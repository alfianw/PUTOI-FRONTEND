import type { LucideIcon } from "lucide-react";

// Header section seragam: badge kecil + judul + subjudul (pola dari halaman PUTOI-TIK)
export function SectionHeader({
  icon: Icon,
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  icon?: LucideIcon;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && (
        <span
          className={`mb-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide uppercase ${
            light ? "bg-white/15 text-white" : "bg-blue-50 text-blue-900 ring-1 ring-blue-100"
          }`}
        >
          {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl sm:text-4xl ${light ? "text-white" : "text-blue-900"}`}>{title}</h2>
      {subtitle && (
        <p className={`mt-3 text-base sm:text-lg ${light ? "text-blue-100" : "text-gray-600"}`}>{subtitle}</p>
      )}
    </div>
  );
}
