import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { SectionHeader } from "./site/SectionHeader";
import { Pager } from "./site/Pager";
import galeri1 from "../assets/galeri/galeri-1.png";
import galeri2 from "../assets/galeri/galeri-2.png";
import galeri3 from "../assets/galeri/galeri-3.png";
import galeri4 from "../assets/galeri/galeri-4.jpg";
import galeri5 from "../assets/galeri/galeri-5.jpg";
import galeri6 from "../assets/galeri/galeri-6.jpg";
import galeri7 from "../assets/galeri/galeri-7.jpg";
import galeri8 from "../assets/galeri/galeri-8.jpg";
import galeri9 from "../assets/galeri/galeri-9.jpg";
import galeri10 from "../assets/galeri/galeri-10.jpeg";
import galeri11 from "../assets/galeri/galeri-11.jpg";
import galeri12 from "../assets/galeri/galeri-12.jpeg";

const images = [
  { src: galeri1, alt: "galeri image 1", caption: "Kegiatan PUTOI-TIK 1" },
  { src: galeri2, alt: "galeri image 2", caption: "Kegiatan PUTOI-TIK 2" },
  { src: galeri3, alt: "galeri image 3", caption: "Kegiatan PUTOI-TIK 3" },
  { src: galeri4, alt: "galeri image 4", caption: "Kegiatan PUTOI-TIK 4" },
  { src: galeri5, alt: "galeri image 5", caption: "Kegiatan PUTOI-TIK 5" },
  { src: galeri6, alt: "galeri image 6", caption: "Kegiatan PUTOI-TIK 6" },
  { src: galeri7, alt: "galeri image 7", caption: "Kegiatan PUTOI-TIK 7" },
  { src: galeri8, alt: "galeri image 8", caption: "Kegiatan PUTOI-TIK 8" },
  { src: galeri9, alt: "galeri image 9", caption: "Kegiatan PUTOI-TIK 9" },
  { src: galeri10, alt: "galeri image 10", caption: "Kegiatan PUTOI-TIK 10" },
  { src: galeri11, alt: "galeri image 11", caption: "Kegiatan PUTOI-TIK 11" },
  { src: galeri12, alt: "galeri image 12", caption: "Kegiatan PUTOI-TIK 12" },
];

export function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const imagesPerPage = 8;
  const totalPages = Math.ceil(images.length / imagesPerPage);
  const startIdx = (page - 1) * imagesPerPage;
  const pagedImages = images.slice(startIdx, startIdx + imagesPerPage);

  const step = (d: number) =>
    setOpenIndex((i) => (i === null ? i : (i + d + images.length) % images.length));

  // Lightbox: Esc menutup, panah kiri/kanan berpindah gambar
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex]);

  return (
    <section id="gallery" className="scroll-mt-20 bg-gray-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          icon={Images}
          eyebrow="Galeri"
          title="Kegiatan & Fasilitas"
          subtitle="Dokumentasi kegiatan pelatihan dan fasilitas laboratorium PUTOI-TIK"
        />

        <div className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:grid-cols-4">
          {pagedImages.map((img, idx) => (
            <button
              key={startIdx + idx}
              type="button"
              onClick={() => setOpenIndex(startIdx + idx)}
              className={`group relative cursor-pointer overflow-hidden rounded-xl bg-gray-200 ${
                idx === 0 ? "col-span-2 row-span-2" : idx === 5 ? "lg:col-span-2" : ""
              }`}
              aria-label={`Buka ${img.caption}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="p-3 text-left text-sm font-medium text-white">{img.caption}</span>
              </div>
            </button>
          ))}
        </div>

        <Pager page={page} totalPages={totalPages} onChange={setPage} />

        {openIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={images[openIndex].caption}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setOpenIndex(null)}
          >
            <figure className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img
                src={images[openIndex].src}
                alt={images[openIndex].alt}
                className="max-h-[80vh] w-full rounded-xl object-contain"
              />
              <figcaption className="mt-3 text-center text-sm text-white/80">
                {images[openIndex].caption} · {openIndex + 1} / {images.length}
              </figcaption>
              {[
                { d: -1, Icon: ChevronLeft, cls: "left-2", label: "Gambar sebelumnya" },
                { d: 1, Icon: ChevronRight, cls: "right-2", label: "Gambar berikutnya" },
              ].map(({ d, Icon, cls, label }) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => step(d)}
                  className={`absolute top-1/2 ${cls} flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-gray-900 shadow hover:bg-white`}
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </figure>
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              className="absolute right-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/90 text-gray-900 shadow hover:bg-white"
              aria-label="Tutup galeri"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
