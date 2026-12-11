import { ChevronLeft, ChevronRight } from "lucide-react";

// Paginasi ringkas dipakai di semua daftar (pelatihan, jasa, galeri, berita)
export function Pager({
  page,
  totalPages,
  onChange,
  disabled = false,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  disabled?: boolean;
}) {
  if (totalPages <= 1) return null;
  const btn =
    "inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors hover:border-blue-900 hover:text-blue-900 disabled:pointer-events-none disabled:opacity-40 cursor-pointer";
  return (
    <nav className="mt-10 flex items-center justify-center gap-3" aria-label="Paginasi">
      <button type="button" className={btn} disabled={disabled || page <= 1} onClick={() => onChange(page - 1)}>
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        <span className="hidden text-sm sm:inline">Sebelumnya</span>
      </button>
      <span className="min-w-28 text-center text-sm text-gray-600" aria-live="polite">
        Halaman <span className="font-semibold text-gray-900">{page}</span> dari {totalPages}
      </span>
      <button type="button" className={btn} disabled={disabled || page >= totalPages} onClick={() => onChange(page + 1)}>
        <span className="hidden text-sm sm:inline">Selanjutnya</span>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
