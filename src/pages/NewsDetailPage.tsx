import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Calendar, User, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export default function NewsDetailPage() {
    const navigate = useNavigate();
  const { slug } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [imageIndex, setImageIndex] = useState(0);
  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  // Reset index when images change
  useEffect(() => {
    if (data && Array.isArray(data.images) && data.images.length > 0) {
      setImageIndex(0);
    }
  }, [data?.images?.length]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!data || !data.images || data.images.length <= 1) return;
      if (e.key === 'ArrowLeft') {
        setImageIndex(i => (i <= 0 ? data.images.length - 1 : i - 1));
      } else if (e.key === 'ArrowRight') {
        setImageIndex(i => (i >= data.images.length - 1 ? 0 : i + 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [data]);

  // Preload next image for smoother transitions
  useEffect(() => {
    if (!data || !data.images || data.images.length <= 1) return;
    const next = imageIndex >= data.images.length - 1 ? 0 : imageIndex + 1;
    const img = new Image();
    img.src = encodeURI(`${API_BASE}${data.images[next].imagePath}`);
  }, [imageIndex, data]);

  useEffect(() => {
    async function fetchDetail() {
      setLoading(true);

      // fetch all news to find the id by slug (existing logic)
      const res = await fetch(`${API_BASE}/api/news/paginaton`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sortBy: "id", sortOrder: "desc", limit: "100" }),
      });
      const result = await res.json();

      if (!result.data) {
        setData(null);
        setLoading(false);
        return;
      }

      const match = result.data.find((n: any) => {
        const s = n.title.toString().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-').replace(/^-+|-+$/g, '');
        return s === slug;
      });

      if (!match) {
        setData(null);
        setLoading(false);
        return;
      }

      // fetch detail by id to get images and full content
      try {
        const det = await fetch(`${API_BASE}/api/news/detail`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: String(match.id) }),
        });
        const detJson = await det.json();
        if (detJson.code === '00' && detJson.data) {
          setData(detJson.data);
          setImageIndex(0);
        } else {
          // fallback to match if detail not available
          setData(match);
        }
      } catch (e) {
        console.error('Failed to fetch news detail', e);
        setData(match);
      }

      setLoading(false);
    }

    fetchDetail();
  }, [slug]);

  const toNews = () => {
    navigate('/');
    setTimeout(() => document.getElementById('news')?.scrollIntoView({ behavior: 'smooth' }), 150);
  };
  const imgs = data?.images ?? [];
  const src = (p: string) => encodeURI(`${API_BASE}${p}`);

  const shell = (children: React.ReactNode) => (
    <div className="min-h-screen bg-white">
      <Navbar />
      {children}
      <Footer />
    </div>
  );

  if (loading) {
    return shell(
      <div className="mx-auto max-w-3xl animate-pulse px-4 py-16">
        <div className="h-4 w-40 rounded bg-gray-200" />
        <div className="mt-6 h-10 w-3/4 rounded bg-gray-200" />
        <div className="mt-8 aspect-video rounded-2xl bg-gray-200" />
        <div className="mt-8 space-y-3">
          <div className="h-4 rounded bg-gray-200" />
          <div className="h-4 w-5/6 rounded bg-gray-200" />
        </div>
      </div>
    );
  }
  if (!data) {
    return shell(
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
        <p className="text-xl font-semibold text-gray-900">Berita tidak ditemukan</p>
        <p className="mt-2 text-gray-600">Berita mungkin sudah dihapus atau tautannya salah.</p>
        <Button className="mt-6 cursor-pointer bg-blue-900 hover:bg-blue-800" onClick={toNews}>
          Lihat semua berita
        </Button>
      </div>
    );
  }

  return shell(
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="text-sm" aria-label="Breadcrumb">
        <ol className="flex min-w-0 items-center gap-2 text-gray-500">
          <li><a href="#/" className="hover:text-blue-900">Beranda</a></li>
          <li aria-hidden="true">/</li>
          <li><button type="button" onClick={toNews} className="cursor-pointer hover:text-blue-900">Berita</button></li>
          <li aria-hidden="true">/</li>
          <li className="truncate font-medium text-blue-900" title={data.title} aria-current="page">{data.title}</li>
        </ol>
      </nav>

      <header className="mt-6">
        <h1 className="text-3xl leading-tight text-gray-900 sm:text-4xl">{data.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-600">
          <span className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-blue-900" aria-hidden="true" />
            <time dateTime={data.createdAt}>
              {new Date(data.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </time>
          </span>
          <span className="flex items-center gap-2">
            <User className="h-4 w-4 text-blue-900" aria-hidden="true" />
            {data.author}
          </span>
        </div>
      </header>

      {imgs.length > 0 && (
        <figure className="mt-8">
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
            <img src={src(imgs[imageIndex].imagePath)} alt={data.title} className="h-full w-full object-cover" />
            {imgs.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setImageIndex(i => (i <= 0 ? imgs.length - 1 : i - 1))}
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-lg hover:bg-white"
                  aria-label="Gambar sebelumnya"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setImageIndex(i => (i >= imgs.length - 1 ? 0 : i + 1))}
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-lg hover:bg-white"
                  aria-label="Gambar berikutnya"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs text-white">
                  {imageIndex + 1} / {imgs.length}
                </span>
              </>
            )}
          </div>
          {imgs.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {imgs.map((im: any, idx: number) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setImageIndex(idx)}
                  className={`h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg transition ${idx === imageIndex ? 'ring-2 ring-blue-900 ring-offset-2' : 'opacity-60 hover:opacity-100'}`}
                  aria-label={`Tampilkan gambar ${idx + 1}`}
                  aria-current={idx === imageIndex}
                >
                  <img src={src(im.imagePath)} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </figure>
      )}

      <div
        className="prose prose-lg mt-10 max-w-none break-words text-gray-800 prose-headings:text-gray-900 prose-a:text-blue-900"
        dangerouslySetInnerHTML={{ __html: data.description }}
      />

      {(data.fileDescription || data.fileUrl) && (
        <div className="mt-10 rounded-2xl bg-blue-50 p-6 text-gray-700">
          {data.fileDescription && <p><strong>Lampiran:</strong> {data.fileDescription}</p>}
          {data.fileUrl && (
            <Button asChild className="mt-4 bg-blue-900 hover:bg-blue-800">
              <a href={data.fileUrl} target="_blank" rel="noopener noreferrer">Lihat Lampiran</a>
            </Button>
          )}
        </div>
      )}

      <div className="mt-12 border-t border-gray-100 pt-8">
        <Button variant="outline" className="h-11 cursor-pointer" onClick={toNews}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke daftar berita
        </Button>
      </div>
    </article>
  );
}
