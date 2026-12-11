import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import "flag-icons/css/flag-icons.min.css";

interface CountryStat {
  countryCode: string;
  countryName: string;
  total: number;
}

const API_BASE = import.meta.env.VITE_API_BASE_URL;

// "Pengunjung Kami": catat kunjungan sekali per sesi browser, lalu tampilkan 10 negara teratas
export function VisitorStats() {
  const [stats, setStats] = useState<CountryStat[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = () =>
      fetch(`${API_BASE}/api/visitors/top?limit=10`)
        .then((r) => r.json())
        .then((d) => !cancelled && setStats(d.data ?? []))
        .catch(() => !cancelled && setStats([]));

    if (sessionStorage.getItem("putoi-visit-tracked")) {
      load();
    } else {
      sessionStorage.setItem("putoi-visit-tracked", "1");
      fetch(`${API_BASE}/api/visitors/track`, { method: "POST" }).catch(() => {}).finally(load);
    }
    return () => { cancelled = true; };
  }, []);

  if (stats !== null && stats.length === 0) return null;

  return (
    <section aria-labelledby="visitor-title" className="mt-12 rounded-2xl bg-gray-800/50 p-6 ring-1 ring-gray-800 sm:p-8">
      <h3 id="visitor-title" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
        <Users className="h-4 w-4 text-blue-400" aria-hidden="true" />
        Pengunjung Kami
      </h3>

      <ol className="mt-6 grid gap-x-12 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5">
        {(stats ?? Array.from({ length: 6 }, () => null)).map((s, i) => (
          <li key={s?.countryCode ?? i} className="flex items-center gap-3 border-b border-gray-800 py-3 text-sm">
            {s ? (
              <>
                <span
                  className={`fi fi-${s.countryCode.toLowerCase()} shrink-0 rounded-sm ring-1 ring-white/10`}
                  style={{ width: 24, height: 18, backgroundSize: "cover" }}
                  aria-hidden="true"
                />
                <span className="truncate text-gray-300">{s.countryName}</span>
                <span className="ml-auto font-semibold tabular-nums text-white">{s.total.toLocaleString("en-US")}</span>
              </>
            ) : (
              <span className="h-4 w-full animate-pulse rounded bg-gray-800" />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
