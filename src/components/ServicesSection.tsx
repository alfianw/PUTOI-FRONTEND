import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Wrench, MessageCircle } from "lucide-react";
import { SectionHeader } from "./site/SectionHeader";
import { SearchField } from "./site/SearchField";
import { Pager } from "./site/Pager";
import { EmptyState } from "./site/EmptyState";
import { stripHtml } from "./site/stripHtml";
import jasa1 from "../assets/jasa/jasa-1.png";
import jasa2 from "../assets/jasa/jasa-2.png";

const jasaImages = [jasa1, jasa2];

export function ServicesSection() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filterTitle, setFilterTitle] = useState("");

  const [showDetail, setShowDetail] = useState(false);
  const [detailData, setDetailData] = useState<any>(null);

  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  // ===================== FETCH SERVICES =====================
  const fetchServices = async () => {
    setLoading(true);

    const body = {
      sortBy: "id",
      sortOrder: "desc",
      limit: "6",
      page,
      filters: {
        title: filterTitle,
        author: "",
        category: ""
      },
    };

    const res = await fetch(`${API_BASE}/api/product/pagination`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    console.log("PRODUCT RESPONSE:", data);

    setServices(data.data || []);
    setTotalPages(data.totalPages || 1);
    setLoading(false);
  };

  // ===================== FETCH DETAIL =====================
  const fetchDetail = async (id: number) => {
    const res = await fetch(`${API_BASE}/api/product/detail`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    const data = await res.json();
    setDetailData(data.data);
    setShowDetail(true);
  };

  useEffect(() => {
    fetchServices();
  }, [page]);

  useEffect(() => {
    const delay = setTimeout(() => {
      setPage(1);
      fetchServices();
    }, 500);
    return () => clearTimeout(delay);
  }, [filterTitle]);

  return (
    <section id="services" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeader
          icon={Wrench}
          eyebrow="Jasa"
          title="Layanan Jasa"
          subtitle="Kalibrasi, system integrator, sewa TUK, dan layanan teknis lainnya"
        />

        <SearchField value={filterTitle} onChange={setFilterTitle} placeholder="Cari jasa..." />

        {/* CARD GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-gray-100 bg-white">
                <div className="aspect-[16/10] bg-gray-200" />
                <div className="space-y-3 p-6">
                  <div className="h-5 w-3/4 rounded bg-gray-200" />
                  <div className="h-3 rounded bg-gray-200" />
                </div>
              </div>
            ))
          ) : services.length === 0 ? (
            <EmptyState text="Belum ada jasa yang ditampilkan" hint="Hubungi kami untuk kebutuhan layanan khusus." />
          ) : (
            services.map((item: any, idx: number) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-blue-50">
                  <img
                    src={jasaImages[idx % jasaImages.length]}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.category && (
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-blue-900 shadow">
                      {item.category}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="line-clamp-2 text-xl text-gray-900">{item.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-gray-600">
                    {stripHtml(item.description) || "Deskripsi singkat tidak tersedia."}
                  </p>
                  <div className="mt-auto flex gap-3 pt-6">
                    <Button
                      variant="outline"
                      className="h-11 flex-1 cursor-pointer"
                      onClick={(e) => { e.stopPropagation(); fetchDetail(item.id); }}
                    >
                      Detail
                    </Button>
                    <a
                      href="https://wa.me/62895365540539"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-blue-900 text-sm font-medium text-white transition-colors hover:bg-blue-800"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Hubungi
                    </a>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        <Pager page={page} totalPages={totalPages} onChange={setPage} disabled={loading} />

        {/* HUBUNGI CARD */}
        <div className="relative mt-16 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 px-6 py-12 text-center text-white shadow-xl sm:px-12">
          <div
            className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <h3 className="text-2xl sm:text-3xl">Butuh layanan yang sesuai kebutuhan Anda?</h3>
            <p className="mt-3 text-blue-100">Tim kami siap membantu konsultasi pelatihan, kalibrasi, dan integrasi sistem.</p>
            <a
              href="https://wa.me/62895365540539"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 font-semibold text-blue-900 shadow transition-colors hover:bg-blue-50"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Hubungi via WhatsApp
            </a>
          </div>
        </div>

        {/* DETAIL MODAL */}
        <Dialog open={showDetail} onOpenChange={setShowDetail}>
          <DialogContent className="max-w-lg">
            {detailData && (
              <div className="space-y-4 text-gray-800">
                <h2 className="text-2xl text-blue-900">
                  {detailData.title}
                </h2>
                <div className="prose prose-sm max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: detailData.description || "" }} />
                <div className="space-y-2 text-sm">
                  <div><strong>Kategori:</strong> {detailData.category}</div>
                  {/* <div><strong>Penulis:</strong> {detailData.author}</div>
                  <div><strong>Dibuat:</strong> {detailData.createdAt}</div>
                  <div><strong>Diperbarui:</strong> {detailData.updateAt}</div> */}
                </div>
                <div className="flex justify-center mt-6">
                  <a
                    href="https://wa.me/6285755450598"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                  >
                    Hubungi Kami
                  </a>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

      </div>
    </section>
  );
}
