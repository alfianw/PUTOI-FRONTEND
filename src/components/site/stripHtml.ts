// Deskripsi dari editor tiptap berupa HTML; untuk ringkasan kartu cukup teks polos
export const stripHtml = (html?: string) =>
  (html ?? "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
