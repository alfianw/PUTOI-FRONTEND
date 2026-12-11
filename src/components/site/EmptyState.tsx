import { SearchX } from "lucide-react";

export function EmptyState({ text = "Data tidak ditemukan", hint }: { text?: string; hint?: string }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
      <SearchX className="mb-3 h-10 w-10 text-gray-300" aria-hidden="true" />
      <p className="font-medium text-gray-700">{text}</p>
      {hint && <p className="mt-1 text-sm text-gray-500">{hint}</p>}
    </div>
  );
}
