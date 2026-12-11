import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";


import { useNavigate } from "react-router-dom";
function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}
import { Calendar, User, ArrowRight, Newspaper } from "lucide-react";

export function NewsSection() {
    const navigate = useNavigate();
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filterTitle, setFilterTitle] = useState("");

  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  // Satu effect untuk page + filter (debounce) agar tidak ada fetch ganda/balapan
  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/api/news/paginaton`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sortBy: "id",
            sortOrder: "desc",
            limit: "6",
            page: String(page),
            filters: { title: filterTitle, author: "" },
          }),
        });
        const data = await res.json();
        if (cancelled) return;
        setNews(data.data || []);
        setTotalPages(Math.max(1, data.totalPages || 1));
      } catch {
        if (!cancelled) setNews([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, filterTitle ? 400 : 0);
    return () => { cancelled = true; clearTimeout(t); };
  }, [page, filterTitle]);

  return (
    <section id="news" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl text-gray-900 mb-4">
            Berita & Artikel Terbaru
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Informasi terkini seputar dunia pendidikan dan teknologi
          </p>
        </div>

        {/* FILTER */}
        <div className="flex justify-end mb-6">
          <Input
            placeholder="Cari berita..."
            className="w-full sm:w-80 shadow-sm"
            value={filterTitle}
            aria-label="Cari berita"
            onChange={(e) => { setFilterTitle(e.target.value); setPage(1); }}
          />
        </div>

        {/* CARD GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 grid-cols-1 gap-6">
          {loading ? (
            <>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="overflow-hidden gap-0 animate-pulse">
                  <div className="aspect-video bg-gray-200" />
                  <div className="p-6 space-y-4">
                    <div className="h-4 bg-gray-300 rounded"></div>
                    <div className="h-3 bg-gray-300 rounded w-2/3"></div>
                    <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                  </div>
                </Card>
              ))}
            </>
          ) : news.length === 0 ? (
            <div className="col-span-full text-center py-20 text-gray-600 text-xl">
              Data tidak ditemukan
            </div>
          ) : (
            news.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden gap-0 hover:shadow-xl transition-shadow duration-300 group cursor-pointer flex flex-col"
                onClick={() => navigate(`/news/${slugify(item.title)}`)}
              >
                <div className="aspect-video bg-gray-100 overflow-hidden">
                  {item.thumbnail ? (
                    <img
                      src={encodeURI(`${API_BASE}${item.thumbnail}`)}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <Newspaper className="w-12 h-12" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div className="p-6 space-y-4 flex-1 flex flex-col">
                  {/* DATE */}
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(item.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  {/* TITLE */}
                  <h3 className="text-xl text-gray-900 line-clamp-2 group-hover:text-blue-900 transition-colors">
                    {item.title}
                  </h3>

                  <div
                    className="text-gray-600 line-clamp-3 prose prose-sm max-w-full break-words"
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />

                  {/* Optional File Description */}
                  {item.fileDescription && (
                    <p className="text-gray-500 text-sm line-clamp-2 italic">
                      {item.fileDescription}
                    </p>
                  )}

                  {/* FOOTER */}
                  <div className="flex items-center justify-between pt-4 border-t mt-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User className="w-4 h-4" />
                      <span>{item.author}</span>
                    </div>
                    <Button
                      variant="ghost"
                      className="gap-2 hover:!text-white hover:bg-blue-900 cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/news/${slugify(item.title)}`);
                      }}
                    >
                      Baca
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* PAGINATION */}
        <div className="flex items-center justify-between pt-8">
          <Button
            variant="outline"
            disabled={page <= 1 || loading}
            onClick={() => setPage(page - 1)}
          >
            Sebelumnya
          </Button>

          <div className="text-gray-700">Halaman {page} dari {totalPages}</div>

          <Button
            variant="outline"
            disabled={page >= totalPages || loading}
            onClick={() => setPage(page + 1)}
          >
            Selanjutnya
          </Button>
        </div>

      </div>
    </section>
  );
}
