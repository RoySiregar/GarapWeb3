import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi',
  description: 'Kebijakan privasi GarapWeb3: data, cookie, dan penyimpanan lokal.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Kebijakan Privasi"
      updated="Desember 2026"
      note="Dokumen ini adalah kerangka umum dan bukan nasihat hukum. Konsultasikan dengan penasihat hukum sebelum mengandalkannya."
    >
      <h2>1. Data yang kami proses</h2>
      <p>
        Pengunjung publik tidak perlu membuat akun. Kami tidak sengaja mengumpulkan data pribadi
        selain yang diperlukan untuk operasional dan keamanan situs.
      </p>

      <h2>2. Cookie &amp; penyimpanan lokal</h2>
      <ul>
        <li>
          <strong>Cookie admin</strong>: cookie sesi httpOnly untuk autentikasi CMS admin. Cookie
          ini tidak digunakan untuk pelacakan iklan.
        </li>
        <li>
          <strong>localStorage</strong>: progres checklist garapan disimpan di browser Anda dan
          tidak dikirim ke server.
        </li>
      </ul>

      <h2>3. Log &amp; pihak ketiga</h2>
      <p>
        Server/hosting dapat mencatat log teknis (misalnya alamat IP dan waktu akses) untuk
        keamanan dan diagnostik. Widget harga dapat meminta data dari API pihak ketiga (CoinGecko)
        dari browser Anda, sehingga penyedia tersebut dapat menerima alamat IP sesuai kebijakan
        mereka.
      </p>

      <h2>4. Tautan pihak ketiga</h2>
      <p>
        Kami tidak bertanggung jawab atas praktik privasi website pihak ketiga yang ditautkan dari
        situs ini.
      </p>

      <h2>5. Keamanan</h2>
      <p>
        Kami menerapkan langkah wajar untuk melindungi situs, namun tidak ada sistem yang
        sepenuhnya aman.
      </p>

      <h2>6. Kontak</h2>
      <p>
        Untuk pertanyaan terkait privasi, hubungi melalui halaman{' '}
        <Link href="/contact" className="text-violet-300 underline">
          Contact
        </Link>
        .
      </p>
    </LegalPage>
  );
}
