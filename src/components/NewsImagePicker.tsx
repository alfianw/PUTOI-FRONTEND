import { useEffect, useRef, useState } from "react";
import { ImagePlus, RefreshCw, Trash2 } from "lucide-react";

export interface PickerImage {
    imageId?: number; // ada = gambar lama di server
    url?: string;     // URL gambar lama
    file?: File;      // file baru / pengganti
}

const ACCEPT = "image/jpeg,image/png,image/webp,image/gif";
const MAX_MB = 5;

function Thumb({ img }: { img: PickerImage }) {
    const [src, setSrc] = useState(img.url ?? "");
    useEffect(() => {
        if (!img.file) { setSrc(img.url ?? ""); return; }
        const u = URL.createObjectURL(img.file);
        setSrc(u);
        return () => URL.revokeObjectURL(u);
    }, [img.file, img.url]);
    return <img src={src} alt="" className="h-full w-full object-cover" />;
}

export function NewsImagePicker({
    images,
    onChange,
    editable = true,
    onError,
}: {
    images: PickerImage[];
    onChange: (images: PickerImage[]) => void;
    editable?: boolean;
    onError?: (msg: string) => void;
}) {
    const addRef = useRef<HTMLInputElement>(null);
    const replaceRef = useRef<HTMLInputElement>(null);
    const [replaceIdx, setReplaceIdx] = useState<number | null>(null);

    const valid = (f: File) => {
        if (!ACCEPT.split(",").includes(f.type)) { onError?.(`${f.name}: format harus JPG, PNG, WEBP, atau GIF`); return false; }
        if (f.size > MAX_MB * 1024 * 1024) { onError?.(`${f.name}: ukuran maksimal ${MAX_MB} MB`); return false; }
        return true;
    };

    const btn = "inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-800 shadow hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer";

    return (
        <div>
            {images.length === 0 && !editable && (
                <p className="text-sm text-gray-500">Belum ada gambar.</p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {images.map((img, idx) => (
                    <div key={img.imageId ?? `new-${idx}`} className="relative aspect-video overflow-hidden rounded-lg border bg-gray-100">
                        <Thumb img={img} />
                        {idx === 0 && (
                            <span className="absolute left-2 top-2 rounded bg-blue-900/90 px-2 py-0.5 text-xs text-white">Sampul</span>
                        )}
                        {img.file && img.imageId && (
                            <span className="absolute left-2 bottom-2 rounded bg-amber-500/90 px-2 py-0.5 text-xs text-white">Diganti</span>
                        )}
                        {editable && (
                            <div className="absolute right-2 top-2 flex gap-1.5">
                                {img.imageId && (
                                    <button type="button" className={btn} aria-label={`Ganti gambar ${idx + 1}`} title="Ganti gambar"
                                        onClick={() => { setReplaceIdx(idx); replaceRef.current?.click(); }}>
                                        <RefreshCw className="h-4 w-4" />
                                    </button>
                                )}
                                <button type="button" className={`${btn} text-red-600`} aria-label={`Hapus gambar ${idx + 1}`} title="Hapus gambar"
                                    onClick={() => onChange(images.filter((_, i) => i !== idx))}>
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        )}
                    </div>
                ))}

                {editable && (
                    <button type="button" onClick={() => addRef.current?.click()}
                        className="flex aspect-video flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-gray-300 text-sm text-gray-600 hover:border-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer">
                        <ImagePlus className="h-6 w-6" />
                        Tambah gambar
                    </button>
                )}
            </div>

            {editable && (
                <p className="mt-2 text-xs text-gray-500">JPG, PNG, WEBP, atau GIF, maks {MAX_MB} MB. Gambar pertama jadi sampul.</p>
            )}

            <input ref={addRef} type="file" accept={ACCEPT} multiple className="hidden"
                onChange={(e) => {
                    const files = Array.from(e.target.files ?? []).filter(valid);
                    if (files.length) onChange([...images, ...files.map((file) => ({ file }))]);
                    e.target.value = "";
                }} />
            <input ref={replaceRef} type="file" accept={ACCEPT} className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file && replaceIdx !== null && valid(file)) {
                        onChange(images.map((img, i) => (i === replaceIdx ? { ...img, file } : img)));
                    }
                    setReplaceIdx(null);
                    e.target.value = "";
                }} />
        </div>
    );
}
