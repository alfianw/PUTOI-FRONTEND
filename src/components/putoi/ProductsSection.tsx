
import { Droplet, Package, Cylinder } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState } from "react";
import botolBesarKecil from "../../assets/produk/botol-besar-kecil.png";
import galonBotolBesarKecil from "../../assets/produk/galon-botol-besar-kecil.png";

export function ProductsSection() {
  const [openImageIndex, setOpenImageIndex] = useState<number | null>(null);

  const products = [
    {
      icon: Package,
      title: "Air Minum Kemasan 600 ml",
      desc: "Air minum dalam kemasan 600 ml merupakan varian utama produksi PUTOI-TIK. Dikemas dengan desain ergonomis dan higienis, cocok untuk aktivitas harian, rapat, pelatihan, maupun kegiatan kampus.",
      image: botolBesarKecil,
      gradient: "from-blue-900 to-blue-700"
    },
    {
      icon: Package,
      title: "Air Minum Kemasan 300 ml",
      desc: "Air minum 300 ml dirancang untuk kebutuhan kegiatan formal, seminar, dan pertemuan skala besar. Kemasan praktis dan ekonomis menjadikannya pilihan ideal untuk instansi maupun acara kampus.",
      image: botolBesarKecil,
      gradient: "from-blue-800 to-blue-600"
    },
    {
      icon: Cylinder,
      title: "Air Galon 19 Liter",
      desc: "Air galon 19 liter merupakan varian air isi ulang berkualitas tinggi hasil proses RO, Ozonisasi, dan UV. Produk ini diperuntukkan bagi kebutuhan kantor, laboratorium, dan industri kecil menengah.",
      image: galonBotolBesarKecil,
      gradient: "from-blue-700 to-blue-600"
    },
    {
      icon: Package,
      title: "Botol Kemasan 600ml & 300ml",
      desc: "Kami menawarkan produksi botol kemasan 600ml dan 300ml siap pakai dengan desain modern dan kemasan yang ramah lingkungan untuk kebutuhan retail dan distribusi.",
      image: botolBesarKecil,
      gradient: "from-blue-900 to-blue-700"
    }
  ];

  return (
    <section id="products" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-blue-900 ring-1 ring-blue-100 mb-4">
            <Droplet className="w-4 h-4" />
            <span className="text-sm">AMDK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl mb-4 text-blue-900">AMDK</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-2">
            Air Bersih Berkualitas – Dari Laboratorium ke Masyarakat
          </p>
          <p className="text-gray-600 max-w-3xl mx-auto">
            PUTOI-TIK menghadirkan produk air minum hasil proses Water Treatment Plant berstandar industri. Setiap tetes air melalui sistem filtrasi bertahap, Reverse Osmosis (RO), Ozonisasi, dan Sterilisasi UV, menghasilkan air yang jernih, higienis, dan sesuai Standar. Produk kami digunakan untuk mendukung kegiatan pendidikan, riset, dan kebutuhan masyarakat umum.
          </p>
        </div>

        {/* Products */}
        <div className="space-y-12">
          {products.map((product, index) => {
            const Icon = product.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-8 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                  <button
                    onClick={() => setOpenImageIndex(index)}
                    className="w-full focus:outline-none"
                    aria-label={`Lihat gambar ${product.title}`}
                  >
                    <ImageWithFallback
                      src={product.image}
                      alt={product.title}
                      className="rounded-2xl shadow-xl ring-1 ring-blue-100 w-full h-[320px] sm:h-[400px] object-contain bg-gradient-to-b from-blue-50 to-white p-6 transition-transform duration-300 hover:scale-[1.02] cursor-pointer"
                    />
                  </button>
                </div>
                <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                  <div className={`bg-gradient-to-br ${product.gradient} rounded-2xl p-8 text-white`}>
                    <Icon className="w-12 h-12 mb-4" />
                    <h3 className="text-2xl mb-4">{product.title}</h3>
                    <p className="leading-relaxed">{product.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quality Assurance */}
        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-xl text-center">
          <Droplet className="w-16 h-16 text-blue-900 mx-auto mb-6" />
          <h3 className="text-2xl text-blue-900 mb-4">Komitmen Kami</h3>
          <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
            Setiap produk melalui kontrol kualitas ketat untuk memastikan kesegaran dan keamanan air yang Anda konsumsi sesuai dengan standar industri internasional.
          </p>
        </div>
      </div>

      {/* Image Modal */}
      {openImageIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setOpenImageIndex(null)}
        >
          <div className="max-w-2xl w-full bg-white rounded shadow-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <ImageWithFallback
                src={products[openImageIndex].image}
                alt={products[openImageIndex].title}
                className="w-full bg-black"
                style={{ height: '70vh', objectFit: 'contain' }}
              />
              <button
                onClick={() => setOpenImageIndex(null)}
                className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
                aria-label="Tutup gambar"
              >
                ✕
              </button>
            </div>
            <div className="p-4">
              <div className="text-lg font-semibold">{products[openImageIndex].title}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
