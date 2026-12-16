param(
  [switch]$Local,
  [switch]$SkipBackup,
  [switch]$SkipBuild,
  [int]$Port = 3410
)

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath 'C:\Roy\GarapWeb3'

$script:pass = 0
$script:fail = 0

function Write-Step([string]$message) {
  Write-Host "`n=== $message ===" -ForegroundColor Cyan
}
function Write-Pass([string]$message) {
  Write-Host "  PASS  $message" -ForegroundColor Green
  $script:pass += 1
}
function Write-Fail([string]$message) {
  Write-Host "  FAIL  $message" -ForegroundColor Red
  $script:fail += 1
}

# --- Load .env tanpa menampilkan nilai ---
$envPath = Join-Path (Get-Location) '.env'
if (-not (Test-Path -LiteralPath $envPath)) { throw '.env tidak ditemukan' }

$envMap = @{}
foreach ($line in Get-Content -LiteralPath $envPath) {
  $trimmed = $line.Trim()
  if (-not $trimmed -or $trimmed.StartsWith('#')) { continue }
  $index = $trimmed.IndexOf('=')
  if ($index -lt 1) { continue }
  $key = $trimmed.Substring(0, $index).Trim()
  $value = $trimmed.Substring($index + 1).Trim().Trim('"').Trim("'")
  $envMap[$key] = $value
}

if ($Local) {
  $localUrl = 'postgresql://postgres@localhost:5433/fakultas_crypto'
  $env:DATABASE_URL = $localUrl
  $env:DIRECT_URL = $localUrl
  Write-Host 'Mode: LOCAL (Postgres 5433)' -ForegroundColor Yellow
} else {
  if ($envMap.ContainsKey('DATABASE_URL')) { $env:DATABASE_URL = $envMap['DATABASE_URL'] }
  if ($envMap.ContainsKey('DIRECT_URL')) { $env:DIRECT_URL = $envMap['DIRECT_URL'] }
  Write-Host 'Mode: NEON (.env)' -ForegroundColor Yellow
}

if (-not $env:DATABASE_URL -or -not $env:DIRECT_URL) {
  throw 'DATABASE_URL / DIRECT_URL kosong'
}

# --- 1. Backup ---
if (-not $SkipBackup) {
  Write-Step '1. Backup database'
  $pgDump = 'C:\Program Files\PostgreSQL\18\bin\pg_dump.exe'
  if (-not (Test-Path -LiteralPath $pgDump)) {
    $cmd = Get-Command pg_dump.exe -ErrorAction SilentlyContinue
    if ($cmd) { $pgDump = $cmd.Source }
  }

  if (-not $pgDump) {
    Write-Fail 'pg_dump tidak ditemukan'
  } else {
    New-Item -ItemType Directory -Force -Path 'backups' | Out-Null
    $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
    $target = Join-Path 'backups' "garapweb3-$stamp.dump"
    & $pgDump $env:DIRECT_URL -Fc -f $target
    $code = $LASTEXITCODE
    if ($code -eq 0 -and (Test-Path -LiteralPath $target)) {
      $size = (Get-Item -LiteralPath $target).Length
      if ($size -gt 0) { Write-Pass "Backup: $target ($size bytes)" } else { Write-Fail 'Backup kosong' }
    } else {
      Write-Fail "pg_dump gagal (exit $code)"
    }
  }
} else {
  Write-Host 'Backup dilewati (-SkipBackup)' -ForegroundColor DarkYellow
}

# --- 2. DB check ---
Write-Step '2. Cek koneksi & data'
node prisma/check.mjs
if ($LASTEXITCODE -eq 0) { Write-Pass 'db check' } else { Write-Fail 'db check' }

Write-Step '2b. Cek brand lama di database'
node prisma/check-brand.mjs
if ($LASTEXITCODE -eq 0) { Write-Pass 'brand DB bersih' } else { Write-Fail 'brand DB lama (jalankan npm run db:rebrand)' }

# --- 3. Lint & build ---
$buildOk = $true
if (-not $SkipBuild) {
  Write-Step '3. Lint & build'
  npm run lint
  if ($LASTEXITCODE -eq 0) { Write-Pass 'lint' } else { Write-Fail 'lint'; $buildOk = $false }

  npm run build
  if ($LASTEXITCODE -eq 0) { Write-Pass 'build' } else { Write-Fail 'build'; $buildOk = $false }
} else {
  Write-Host 'Lint/build dilewati (-SkipBuild)' -ForegroundColor DarkYellow
}

if (-not $buildOk) {
  Write-Step 'Ringkasan'
  Write-Host ("PASS = $script:pass   FAIL = $script:fail") -ForegroundColor Red
  exit 1
}

# --- 4. Start server + HTTP smoke ---
$base = "http://localhost:$Port"
$stdout = Join-Path $env:TEMP 'garapweb3-qa.out'
$stderr = Join-Path $env:TEMP 'garapweb3-qa.err'
$npmCmd = (Get-Command npm.cmd).Source
$server = $null

function Get-Status([string]$path) {
  $status = & curl.exe --noproxy '*' -s -o NUL -w '%{http_code}' ($base + $path)
  return ($status | Out-String).Trim()
}
function Get-Body([string]$path) {
  return ((& curl.exe --noproxy '*' -s ($base + $path)) -join "`n")
}
function Check-Status([string]$path, [string]$expected, [string]$label) {
  $actual = Get-Status $path
  if ($actual -eq $expected) { Write-Pass "$label ($actual)" } else { Write-Fail "$label (expected $expected, got $actual)" }
}
function Check-Contains([string]$path, [string]$needle, [string]$label) {
  $body = Get-Body $path
  if ($body.Contains($needle)) { Write-Pass $label } else { Write-Fail "$label (missing '$needle')" }
}

try {
  Write-Step '4. Start server'
  $server = Start-Process -FilePath $npmCmd -ArgumentList 'run','start','--','-p',"$Port" -PassThru -WindowStyle Hidden -RedirectStandardOutput $stdout -RedirectStandardError $stderr

  $ready = $false
  for ($i = 0; $i -lt 80; $i++) {
    Start-Sleep -Milliseconds 500
    if (Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue) {
      $ready = $true
      break
    }
  }

  if (-not $ready) {
    Write-Fail 'Server gagal start'
    if (Test-Path -LiteralPath $stdout) { Get-Content -LiteralPath $stdout -Tail 20 }
    if (Test-Path -LiteralPath $stderr) { Get-Content -LiteralPath $stderr -Tail 20 }
  } else {
    Write-Pass "Server $base"

    Write-Step '5. HTTP smoke'
    Check-Status '/' '200' 'GET /'
    Check-Status '/berita' '200' 'GET /berita'
    Check-Status '/terms' '200' 'GET /terms'
    Check-Status '/privacy' '200' 'GET /privacy'
    Check-Status '/contact' '200' 'GET /contact'
    Check-Status '/keamanan' '200' 'GET /keamanan'
    Check-Status '/robots.txt' '200' 'GET /robots.txt'
    Check-Status '/sitemap.xml' '200' 'GET /sitemap.xml'
    Check-Status '/api/health' '200' 'GET /api/health'
    Check-Status '/admin/login' '200' 'GET /admin/login'
    Check-Status '/admin' '307' 'GET /admin redirect'

    Check-Contains '/robots.txt' 'Sitemap:' 'robots memuat Sitemap'
    Check-Contains '/sitemap.xml' '<urlset' 'sitemap XML valid'
    Check-Contains '/api/health' '"status":"ok"' 'health DB up'
    Check-Contains '/terms' 'GarapWeb3' 'brand GarapWeb3'
    Check-Contains '/terms' 'https://t.me/GarapWeb3' 'link Telegram'
    Check-Contains '/terms' 'https://youtube.com/RoyCrypto' 'link YouTube'
    Check-Contains '/terms' 'https://x.com/Lync09' 'link X'
    Check-Contains '/terms' 'aria-label="Media sosial"' 'floating bar publik'

    $loginBody = Get-Body '/admin/login'
    if ($loginBody.Contains('aria-label="Media sosial"')) {
      Write-Fail 'floating bar tersembunyi di admin'
    } else {
      Write-Pass 'floating bar tersembunyi di admin'
    }

    $termsBody = Get-Body '/terms'
    if ($termsBody.Contains('Fakultas Crypto')) {
      Write-Fail 'tidak ada brand lama di /terms'
    } else {
      Write-Pass 'tidak ada brand lama di /terms'
    }
  }
} finally {
  $owner = (Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1).OwningProcess
  if ($owner) { Stop-Process -Id $owner -Force -ErrorAction SilentlyContinue }
  if ($server -and -not $server.HasExited) { Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue }
  Remove-Item -LiteralPath $stdout,$stderr -Force -ErrorAction SilentlyContinue
}

Write-Step 'Ringkasan'
$color = if ($script:fail -gt 0) { 'Red' } else { 'Green' }
Write-Host ("PASS = $script:pass   FAIL = $script:fail") -ForegroundColor $color
if ($script:fail -gt 0) { exit 1 }
