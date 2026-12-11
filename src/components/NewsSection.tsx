import { useState, useEffect } from "react";
import { SectionHeader } from "./site/SectionHeader";
import { SearchField } from "./site/SearchField";
import { Pager } from "./site/Pager";
import { EmptyState } from "./site/EmptyState";
import { stripHtml } from "./site/stripHtml";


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

  const fmt = (d: string) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  return (
    <section id="news" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          icon={Newspaper}
          eyebrow="Berita"
          title="Berita & Artikel Terbaru"
          subtitle="Informasi terkini seputar kegiatan, pelatihan, dan teknologi di PUTOI-TIK"
        />

        <SearchField
          value={filterTitle}
          onChange={(v) => { setFilterTitle(v); setPage(1); }}
          placeholder="Cari berita..."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-gray-100 bg-white">
                <div className="aspect-video bg-gray-200" />
                <div className="space-y-3 p-6">
                  <div className="h-3 w-1/3 rounded bg-gray-200" />
                  <div className="h-5 w-3/4 rounded bg-gray-200" />
                  <div className="h-3 rounded bg-gray-200" />
                </div>
              </div>
            ))
          ) : news.length === 0 ? (
            <EmptyState text="Berita tidak ditemukan" hint="Coba kata kunci lain." />
          ) : (
            news.map((item) => {
              const href = `/news/${slugify(item.title)}`;
              return (
                <article
                  key={item.id}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="aspect-video overflow-hidden bg-blue-50">
                    {item.thumbnail ? (
                      <img
                        src={encodeURI(`${API_BASE}${item.thumbnail}`)}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-blue-200">
                        <Newspaper className="h-12 w-12" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-blue-900">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <time dateTime={item.createdAt}>{fmt(item.createdAt)}</time>
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-xl text-gray-900 transition-colors group-hover:text-blue-900">
                      {/* link menutupi seluruh kartu agar bisa diklik dan dibuka via keyboard */}
                      <button
                        type="button"
                        onClick={() => navigate(href)}
                        className="cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {item.title}
                      </button>
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm text-gray-600">{stripHtml(item.description)}</p>
                    <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4 text-sm">
                      <span className="flex items-center gap-2 text-gray-600">
                        <User className="h-4 w-4" aria-hidden="true" />
                        {item.author}
                      </span>
                      <span className="flex items-center gap-1 font-medium text-blue-900">
                        Baca
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        <Pager page={page} totalPages={totalPages} onChange={setPage} disabled={loading} />
      </div>
    </section>
  );
}
