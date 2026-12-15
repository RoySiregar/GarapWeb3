// Seed = contoh kurasi. Ganti/tambah lewat Admin CMS nanti.
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const projects = [
  {
    slug: 'monad-testnet',
    name: 'Monad Testnet',
    logoUrl: null,
    category: 'RETRO_TESTNET',
    networks: ['Monad'],
    rewardType: 'POTENTIAL',
    rewardNote: 'Backer tier-1 — estimasi reward besar',
    costType: 'GAS_ONLY',
    difficulty: 'MEDIUM',
    status: 'ACTIVE',
    isHot: true,
    isFeatured: true,
    shortDesc: 'Testnet L1 paralel dengan backer kuat. Jalankan aktivitas on-chain rutin untuk peluang retroactive.',
    description:
      'Monad adalah Layer-1 berperforma tinggi (parallel EVM) yang didukung investor tier-1. Testnet biasanya jadi ladang retroactive.\n\nLakukan interaksi wajar dan konsisten: swap, bridge, mint, lend/borrow (jika ada), dan jaga aktivitas tersebar beberapa minggu. Hindari bot/volume palsu.',
    backers: ['Paradigm', 'Electric Capital', 'Coinbase Ventures'],
    websiteUrl: 'https://monad.xyz',
    xUrl: 'https://x.com/monad_xyz',
    telegramUrl: null,
    referralUrl: null,
    steps: [
      { order: 1, title: 'Siapkan wallet baru', description: 'Gunakan wallet terpisah khusus testnet.', link: null },
      { order: 2, title: 'Ambil faucet', description: 'Ambil MON testnet dari faucet resmi.', link: 'https://faucet.monad.xyz' },
      { order: 3, title: 'Bridge ke Monad', description: 'Bridge aset dari chain asal ke Monad testnet.', link: null },
      { order: 4, title: 'Aktivitas harian', description: 'Swap/lend/mint rutin beberapa minggu. Konsisten & wajar.', link: null },
    ],
  },
  {
    slug: 'linea-surge',
    name: 'Linea Surge',
    logoUrl: null,
    category: 'RETRO_TESTNET',
    networks: ['Linea'],
    rewardType: 'POTENTIAL',
    rewardNote: 'Program likuiditas — cek kampanye terbaru',
    costType: 'GAS_ONLY',
    difficulty: 'MEDIUM',
    status: 'ACTIVE',
    isHot: true,
    isFeatured: false,
    shortDesc: 'L2 zkEVM dari ConsenSys. Program Surge mendorong likuiditas & aktivitas on-chain.',
    description:
      'Linea adalah zkEVM Layer-2 yang dikembangkan ConsenSys. Program seperti Surge memberi insentif untuk menambah likuiditas dan aktivitas.\n\nPantau pengumuman resmi untuk syarat kampanye (LXP, poin, dsb.).',
    backers: ['ConsenSys'],
    websiteUrl: 'https://linea.build',
    xUrl: 'https://x.com/LineaBuild',
    telegramUrl: null,
    referralUrl: null,
    steps: [
      { order: 1, title: 'Bridge ETH ke Linea', description: 'Gunakan bridge resmi.', link: 'https://bridge.linea.build' },
      { order: 2, title: 'Tambah likuiditas', description: 'Ikuti kampanye Surge di protokol partner resmi.', link: null },
      { order: 3, title: 'Pantau pengumuman', description: 'Cek X/Discord resmi untuk update poin & snapshot.', link: null },
    ],
  },
  {
    slug: 'pixels-ronin',
    name: 'Pixels (Ronin)',
    logoUrl: null,
    category: 'GAME',
    networks: ['Ronin'],
    rewardType: 'CONFIRMED',
    rewardNote: 'Token aktif — reward dari gameplay',
    costType: 'FREE',
    difficulty: 'EASY',
    status: 'ACTIVE',
    isHot: true,
    isFeatured: false,
    shortDesc: 'Web3 farming game di Ronin. Reward dari gameplay & event, tanpa biaya awal.',
    description:
      'Pixels adalah game farming sosial di jaringan Ronin dengan token aktif. Cocok untuk pemula karena gratis dimainkan.\n\nFokus ke gameplay & event resmi; hindari akun ganda/eksploit yang bisa membuat banned.',
    backers: ['Animoca Brands', 'Spartan Group'],
    websiteUrl: 'https://www.pixels.xyz',
    xUrl: 'https://x.com/pixels_online',
    telegramUrl: null,
    referralUrl: null,
    steps: [
      { order: 1, title: 'Buat akun & connect wallet', description: 'Login lewat situs resmi.', link: 'https://www.pixels.xyz' },
      { order: 2, title: 'Selesaikan tutorial', description: 'Ikuti onboarding untuk unlock fitur.', link: null },
      { order: 3, title: 'Mainkan event', description: 'Ikuti event musiman untuk reward tambahan.', link: null },
    ],
  },
  {
    slug: 'grass-network',
    name: 'Grass Network',
    logoUrl: null,
    category: 'AIRDROP',
    networks: ['Solana'],
    rewardType: 'CONFIRMED',
    rewardNote: 'Season aktif — cek eligibility',
    costType: 'FREE',
    difficulty: 'EASY',
    status: 'CLAIMABLE',
    isHot: true,
    isFeatured: true,
    shortDesc: 'DePIN bandwidth di Solana. Jalankan node & cek eligibility claim.',
    description:
      'Grass adalah jaringan DePIN yang memanfaatkan bandwidth idle untuk scraping web publik. Reward diberikan ke node runner.\n\nCek halaman resmi untuk eligibility & jadwal claim. Hanya pakai link resmi.',
    backers: ['Polychain Capital', 'Tribe Capital'],
    websiteUrl: 'https://www.getgrass.io',
    xUrl: 'https://x.com/getgrass_io',
    telegramUrl: null,
    referralUrl: null,
    steps: [
      { order: 1, title: 'Daftar & install node', description: 'Ikuti instruksi resmi di dashboard.', link: 'https://app.getgrass.io' },
      { order: 2, title: 'Jalankan node', description: 'Biarkan node aktif untuk mengumpulkan poin.', link: null },
      { order: 3, title: 'Cek eligibility claim', description: 'Pantau pengumuman resmi soal claim.', link: null },
    ],
  },
  {
    slug: 'sample-ended',
    name: 'Sample Ended Campaign',
    logoUrl: null,
    category: 'AIRDROP',
    networks: ['Base'],
    rewardType: 'ESTIMATED',
    rewardNote: 'Contoh data — sudah berakhir',
    costType: 'FREE',
    difficulty: 'EASY',
    status: 'ENDED',
    isHot: false,
    isFeatured: false,
    shortDesc: 'Contoh kampanye yang sudah Ended (untuk demo tab Ended).',
    description:
      'Ini contoh data seed untuk memperlihatkan tab "Ended". Ganti dengan data kurasi Anda lewat Admin CMS.',
    backers: [],
    websiteUrl: null,
    xUrl: null,
    telegramUrl: null,
    referralUrl: null,
    steps: [{ order: 1, title: 'Kampanye selesai', description: 'Tidak ada aksi lagi.', link: null }],
  },
];

const news = [
  {
    slug: 'panduan-aman-ikut-airdrop',
    title: 'Cara Aman Ikut Airdrop: Checklist Anti-Scam',
    excerpt: 'Sebelum connect wallet, pastikan link resmi, hindari seed phrase, dan pisahkan wallet garapan.',
    content:
      'Airdrop adalah magnet scam. Beberapa aturan wajib:\n\n1) Selalu verifikasi link resmi lewat website/X/Discord official.\n2) JANGAN pernah membagikan seed phrase.\n3) Gunakan wallet terpisah khusus garapan.\n4) Hati-hati "claim" palsu dan signature berbahaya.\n5) DYOR — tidak ada jaminan reward.\n\nGarapWeb3 hanya mengumpulkan informasi; keputusan tetap milik Anda.',
    publishedAt: new Date('2026-11-28T09:00:00Z'),
    published: true,
  },
  {
    slug: 'update-tge-listing',
    title: 'Update TGE & Listing Minggu Ini',
    excerpt: 'Rangkuman singkat jadwal TGE dan listing yang perlu dipantau.',
    content:
      'Pantau kalender TGE resmi proyek. Jangan percaya tanggal dari akun tidak resmi.\n\nGunakan widget harga di atas untuk memantau kondisi pasar sebelum eksekusi.',
    publishedAt: new Date('2026-11-30T09:00:00Z'),
    published: true,
  },
];

async function main() {
  for (const p of projects) {
    const { steps, ...data } = p;
    await prisma.project.upsert({
      where: { slug: data.slug },
      create: { ...data, steps: { create: steps } },
      update: { ...data, steps: { deleteMany: {}, create: steps } },
    });
  }
  for (const n of news) {
    await prisma.newsArticle.upsert({ where: { slug: n.slug }, create: n, update: n });
  }
  console.log(`Seed done: ${projects.length} projects, ${news.length} news`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
