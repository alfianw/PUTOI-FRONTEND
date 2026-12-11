import { Mail, Phone, MapPin, Globe, Instagram, ArrowUpRight } from "lucide-react";
import logo from "../assets/logo-putoi-footer.png";
import { VisitorStats } from "./site/VisitorStats";

const nav = [
  { label: "Beranda", href: "#/" },
  { label: "Pelatihan", href: "#/", id: "courses" },
  { label: "Jasa", href: "#/", id: "services" },
  { label: "Galeri", href: "#/", id: "gallery" },
  { label: "Berita", href: "#/", id: "news" },
  { label: "PUTOI-TIK", href: "#/putoi" },
];

const related = [
  { label: "Politeknik Negeri Jakarta", href: "https://www.pnj.ac.id" },
  { label: "Teknik Elektro PNJ", href: "https://elektro.pnj.ac.id" },
];

const contacts = [
  { Icon: MapPin, text: "Jl. Prof. Dr. G.A. Siwabessy, Kampus Baru UI, Depok 16425" },
  { Icon: Phone, text: "(021) 7270036", href: "tel:+62217270036" },
  { Icon: Mail, text: "putoi@pnj.ac.id", href: "mailto:putoi@pnj.ac.id" },
  { Icon: Globe, text: "putoi.pnj.ac.id", href: "https://putoi.pnj.ac.id" },
];

export function Footer() {
  const go = (id?: string) => {
    if (!id) return;
    // tunggu halaman beranda ter-render bila berasal dari halaman lain
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 120);
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img src={logo} alt="PUTOI-TIK" className="h-10 w-auto" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-400">
              Pusat Unggulan Teknologi Otomasi Industri berbasis Teknologi Informasi dan Komunikasi milik
              Jurusan Teknik Elektro, Politeknik Negeri Jakarta.
            </p>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.instagram.com/elektropnj/"
              aria-label="Instagram Teknik Elektro PNJ"
              className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gray-800 transition-colors hover:bg-blue-900"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Navigasi</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {nav.map((n) => (
                <li key={n.label}>
                  <a href={n.href} onClick={() => go(n.id)} className="transition-colors hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Tautan</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {related.map((r) => (
                <li key={r.href}>
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-white">
                    {r.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Kontak</h3>
            <ul className="mt-5 space-y-4 text-sm">
              {contacts.map(({ Icon, text, href }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  {href ? (
                    <a href={href} className="transition-colors hover:text-white">{text}</a>
                  ) : (
                    <span>{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <VisitorStats />

        <div className="mt-12 border-t border-gray-800 pt-8 text-sm text-gray-500">
          © {new Date().getFullYear()} PUTOI-TIK, Politeknik Negeri Jakarta. Hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
