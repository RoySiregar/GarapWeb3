import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan',
  description: 'Ketentuan penggunaan situs GarapWeb3.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Syarat & Ketentuan"
      updated="Desember 2026"
      note="Dokumen ini adalah kerangka umum dan bukan nasihat hukum. Konsultasikan dengan penasihat hukum sebelum mengandalkannya."
    >
      <p>Dengan mengakses GarapWeb3, Anda menyetujui ketentuan penggunaan berikut.</p>

      <h2>1. Layanan informasi</h2>
      <p>
        GarapWeb3 adalah platform agregator informasi gratis seputar airdrop, testnet, dan
        Web3 games. Kami bukan penyelenggara, afiliasi, atau perwakilan resmi dari proyek yang
        terdaftar.
      </p>

      <h2>2. Bukan nasihat keuangan</h2>
      <p>
        Seluruh konten bersifat edukatif dan informatif, bukan nasihat keuangan, investasi, atau
        hukum. Selalu lakukan riset mandiri (DYOR) dan pahami risiko sebelum berinteraksi dengan
        proyek apa pun.
      </p>

      <h2>3. Tautan pihak ketiga</h2>
      <p>
        Situs dapat memuat tautan ke website, media sosial, atau kontrak pihak ketiga. Kami tidak
        mengendalikan dan tidak bertanggung jawab atas konten, keamanan, atau kebijakan pihak
        ketiga.
      </p>

      <h2>4. Keamanan wallet</h2>
      <p>
        Jangan pernah membagikan seed phrase atau private key. Gunakan wallet terpisah untuk
        aktivitas garapan dan verifikasi setiap tautan resmi sebelum menghubungkan wallet.
      </p>

      <h2>5. Akurasi informasi</h2>
      <p>
        Kami berupaya menyajikan informasi yang akurat dan terbaru, namun tidak menjamin
        kelengkapan, ketepatan, atau ketersediaan informasi. Jadwal, syarat, dan status proyek dapat
        berubah sewaktu-waktu.
      </p>

      <h2>6. Donasi</h2>
      <p>
        Donasi bersifat sukarela dan tidak memberikan hak, keuntungan, atau janji imbal hasil apa
        pun.
      </p>

      <h2>7. Perubahan</h2>
      <p>
        Kami dapat memperbarui ketentuan ini dari waktu ke waktu. Versi terbaru akan dipublikasikan
        di halaman ini.
      </p>

      <h2>8. Kontak</h2>
      <p>
        Pertanyaan dapat disampaikan melalui halaman{' '}
        <Link href="/contact" className="text-violet-300 underline">
          Contact / Get Listed
        </Link>
        .
      </p>
    </LegalPage>
  );
}
