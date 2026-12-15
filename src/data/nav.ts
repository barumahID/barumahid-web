import { ARTICLES } from "./articles";

export interface NavChild {
  href: string;
  label: string;
  description: string;
  audience: string;
  /**
   * Sub layanan di dropdown (masukan pelanggan Okt 2026: layanan di bawah halaman tidak terlihat tanpa scroll). Tampil
   * sebagai daftar rapi dengan keterangan singkat (arahan user Des 2026: jangan seperti chip hasil pencarian).
   */
  subs?: { href: string; label: string; hint: string }[];
}

export interface NavItem {
  href: string;
  label: string;
  children?: NavChild[];
}

export const SERVICE_LINKS: NavChild[] = [
  {
    href: "/layanan/rto",
    label: "Rent-to-Own",
    description: "Sewa sambil menabung DP, lalu miliki rumahnya.",
    audience: "Untuk calon pemilik rumah",
    subs: [
      { href: "/layanan/rto#siap-berdaya", label: "Rumah Berdaya", hint: "Ngekos sambil kumpul DP rumah" },
      { href: "/layanan/rto#siap-bangun", label: "Rumah Bangun", hint: "Punya lahan, bangun bertahap" },
      { href: "/layanan/rto#siap-beli", label: "Rumah Beli", hint: "Jual beli rumah siap huni" },
      { href: "/layanan/rto/cari", label: "Cari unit", hint: "Kos dan rumah di peta" },
    ],
  },
  {
    href: "/layanan/contech",
    label: "ConTech",
    description: "Jasa gambar, analisa struktur, renovasi, dan bangun.",
    audience: "Untuk pemilik proyek",
    subs: [
      { href: "/layanan/contech#renovasi", label: "Renovasi & Bangun", hint: "Biaya per item, RAB berbasis AHSP" },
      { href: "/layanan/contech#harga", label: "Gambar, Modelling & Struktur", hint: "Bersama partner Jururancang" },
      { href: "/layanan/contech#konsultasi", label: "miniCAD", hint: "Denah dan estimasi biaya gratis" },
    ],
  },
];

// Menu Artikel baru muncul kalau sudah ada artikel yang terbit.
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan", children: SERVICE_LINKS },
  // Kemitraan punya menu sendiri, tidak lagi di bawah Layanan (arahan user Okt 2026)
  { href: "/kemitraan", label: "Kemitraan" },
  ...(ARTICLES.length > 0 ? [{ href: "/artikel", label: "Artikel" }] : []),
  // Dulu "Tentang", lalu "Ekosistem", sekarang "Profil" (EN: About Us). Alamat tetap /tentang: /ekosistem sudah
  // dipakai link lama yang mengarah ke RTO.
  { href: "/tentang", label: "Profil" },
];
