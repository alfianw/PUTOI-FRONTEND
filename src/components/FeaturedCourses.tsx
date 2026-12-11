import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

import { AuthModal } from "./AuthModal";
import { Check, Clock, Users, Calendar, GraduationCap, CheckCircle2, XCircle } from "lucide-react";
import { SectionHeader } from "./site/SectionHeader";
import { SearchField } from "./site/SearchField";
import { Pager } from "./site/Pager";
import { EmptyState } from "./site/EmptyState";
import { stripHtml } from "./site/stripHtml";
import pelatihanScada from "../assets/pelatihan/pelatihan-scada.png";
import pelatihanLabview from "../assets/pelatihan/pelatihan-labview.png";

const pelatihanImages = [pelatihanScada, pelatihanLabview];

export function FeaturedCourses() {
  const [trainings, setTrainings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filterTitle, setFilterTitle] = useState("");

  const [showDetail, setShowDetail] = useState(false);
  const [detailData, setDetailData] = useState<any>(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [registeredTrainings, setRegisteredTrainings] = useState<Set<number>>(new Set());

  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedTrainingId, setSelectedTrainingId] = useState<number | null>(null);
  const [selectedTrainingTitle, setSelectedTrainingTitle] = useState<string>("");
  const [dialogErrorMessage, setDialogErrorMessage] = useState<string | null>(null);

  // TOAST STATE
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);
  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  // AUTH MODAL STATE
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const openAuthModal = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  // FETCH TRAINING
  const fetchTraining = async () => {
    setLoading(true);
    const body = {
      sortBy: "id",
      sortOrder: "desc",
      limit: "6",
      page,
      filters: { trainingTitle: filterTitle, author: "" },
    };
    const res = await fetch(`${API_BASE}/api/training/pagination`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    setTrainings(data.data || []);
    setTotalPages(data.totalPages || 1);

    // Check registration status for all trainings
    const token = localStorage.getItem("accessToken");
    if (token && data.data) {
      const registeredSet = new Set<number>();
      for (const training of data.data) {
        try {
          const checkRes = await fetch(`${API_BASE}/api/training-participants/check`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify({ trainingId: String(training.id) }),
          });
          const checkData = await checkRes.json();
          if (checkData.data.registered) {
            registeredSet.add(training.id);
          }
        } catch {
          // Ignore errors
        }
      }
      setRegisteredTrainings(registeredSet);
    }

    setLoading(false);
  };

  // FETCH DETAIL
  const fetchDetail = async (id: number) => {
    const res = await fetch(`${API_BASE}/api/training/detail`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = await res.json();
    setDetailData(data.data);
    setShowDetail(true);
    await checkRegistered(id);
  };

  // DAFTAR PELATIHAN
  const daftarPelatihan = async () => {
    if (!selectedTrainingId) return;

    const token = localStorage.getItem("accessToken");
    if (!token) {
      openAuthModal("signin");
      setShowConfirmDialog(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/api/training-participants/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ trainingId: selectedTrainingId }),
      });

      const data = await response.json();

      if (response.ok && data.code === "00") {
        showToast("success", "Berhasil daftar pelatihan!");
        setShowDetail(false);
        setShowConfirmDialog(false);
        setRegisteredTrainings(prev => new Set(prev).add(selectedTrainingId));
        setDialogErrorMessage(null);
      } else if (response.status === 409) {
        // QUOTA FULL: tampilkan error di dialog
        setDialogErrorMessage(data.message || "Kuota pelatihan sudah penuh.");
      } else {
        setDialogErrorMessage(data.message || "Gagal daftar pelatihan.");
      }
    } catch (err: any) {
      console.error(err);
      setDialogErrorMessage(err.message || "Terjadi kesalahan saat mendaftar pelatihan.");
    }
  };

  // HANDLE DAFTAR CLICK
  const handleDaftarClick = (id: number, title: string) => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      openAuthModal("signin");
      return;
    }
    setSelectedTrainingId(id);
    setSelectedTrainingTitle(title);
    setShowConfirmDialog(true);
  };

  // CHECK REGISTERED
  const checkRegistered = async (trainingId: number) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await fetch(`${API_BASE}/api/training-participants/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ trainingId: String(trainingId) }),
      });
      const data = await res.json();
      setIsRegistered(data.data.registered);
    } catch {
      setIsRegistered(false);
    }
  };

  useEffect(() => { fetchTraining(); }, [page]);
  useEffect(() => {
    const delay = setTimeout(() => { setPage(1); fetchTraining(); }, 500);
    return () => clearTimeout(delay);
  }, [filterTitle]);

  return (
    <>

      <section id="courses" className="scroll-mt-20 bg-gray-50 py-20 sm:py-24">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* AUTH MODAL */}
          <AuthModal
            isOpen={authModalOpen}
            onClose={() => setAuthModalOpen(false)}
            mode={authMode}
          />

          <SectionHeader
            icon={GraduationCap}
            eyebrow="Pelatihan"
            title="Program Pelatihan"
            subtitle="Pilihan pelatihan terstandar industri, dari SCADA hingga kalibrasi"
          />

          <SearchField value={filterTitle} onChange={setFilterTitle} placeholder="Cari pelatihan..." />

          {/* TOAST */}
          {toast && (
            <div
              role="status"
              className="fixed top-20 left-5 z-50 flex min-w-[250px] items-center gap-3 rounded-lg border bg-white px-4 py-3 shadow-lg"
            >
              {toast.type === "success" ? (
                <CheckCircle2 className="h-5 w-5 text-green-600" aria-hidden="true" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" aria-hidden="true" />
              )}
              <span className="font-medium text-gray-800">{toast.message}</span>
            </div>
          )}

          {/* CARD GRID */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-gray-100 bg-white">
                  <div className="aspect-[16/10] bg-gray-200" />
                  <div className="space-y-3 p-6">
                    <div className="h-5 w-3/4 rounded bg-gray-200" />
                    <div className="h-3 rounded bg-gray-200" />
                    <div className="h-3 w-2/3 rounded bg-gray-200" />
                  </div>
                </div>
              ))
            ) : trainings.length === 0 ? (
              <EmptyState hint="Coba kata kunci lain." />
            ) : (
              trainings.map((item: any, idx: number) => {
                const registered = registeredTrainings.has(item.id);
                const closed = registered || item.quotaFull;
                return (
                  <article
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-blue-50">
                      <img
                        src={pelatihanImages[idx % pelatihanImages.length]}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {item.quotaFull && (
                        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-red-600 shadow">
                          Kuota penuh
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="line-clamp-2 text-xl text-gray-900">{item.trainingTitle}</h3>
                      <p className="mt-2 line-clamp-3 text-sm text-gray-600">
                        {stripHtml(item.description || item.shortDescription) || "Deskripsi singkat tidak tersedia."}
                      </p>

                      <dl className="mt-5 space-y-2 border-t border-gray-100 pt-4 text-sm text-gray-700">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 shrink-0 text-blue-900" aria-hidden="true" />
                          <dt className="text-gray-500">Durasi</dt>
                          <dd className="ml-auto text-right font-medium">{item.duration ? `${item.duration} hari` : "-"}</dd>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 shrink-0 text-blue-900" aria-hidden="true" />
                          <dt className="text-gray-500">Min. peserta</dt>
                          <dd className="ml-auto text-right font-medium">{item.minimumParticipants || "-"}</dd>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 shrink-0 text-blue-900" aria-hidden="true" />
                          <dt className="text-gray-500">Jadwal</dt>
                          <dd className="ml-auto text-right font-medium">{item.implementationSchedule || "-"}</dd>
                        </div>
                      </dl>

                      <div className="mt-auto flex gap-3 pt-6">
                        <Button
                          variant="outline"
                          className="h-11 flex-1 cursor-pointer"
                          onClick={(e) => { e.stopPropagation(); fetchDetail(item.id); }}
                        >
                          Detail
                        </Button>
                        <Button
                          disabled={closed}
                          className="h-11 flex-1 cursor-pointer bg-blue-900 text-white hover:bg-blue-800 disabled:bg-gray-200 disabled:text-gray-600"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!closed) handleDaftarClick(item.id, item.trainingTitle);
                          }}
                        >
                          {registered ? "Sudah terdaftar" : item.quotaFull ? "Kuota penuh" : "Daftar"}
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>

          <Pager page={page} totalPages={totalPages} onChange={setPage} disabled={loading} />

          {/* DETAIL MODAL */}
          <Dialog open={showDetail} onOpenChange={setShowDetail}>
            <DialogContent className="max-w-lg z-[9999]" style={{ maxHeight: "600px", overflowY: "auto" }}>
              <DialogHeader>
                <DialogTitle>Detail Pelatihan</DialogTitle>
              </DialogHeader>

              {detailData && (
                <div className="space-y-4 text-gray-800">

                  <h2 className="text-2xl text-blue-900">
                    {detailData.trainingTitle}
                  </h2>

                  <div
                    className="prose prose-sm max-w-none text-gray-700"
                    dangerouslySetInnerHTML={{ __html: detailData.description || "" }}
                  />

                  {/* Informasi Umum */}
                  <div className="space-y-3 text-sm">

                    <div className="flex items-center gap-3">
                      <Clock className="text-blue-700" size={18} />
                      <span><strong>Durasi:</strong> {detailData.duration} Hari</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Users className="text-blue-700" size={18} />
                      <span><strong>Peserta Minimal:</strong> {detailData.minimumParticipants} Peserta</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Calendar className="text-blue-700" size={18} />
                      <span><strong>Jadwal Pelaksanaan:</strong> {detailData.implementationSchedule}</span>
                    </div>

                    {/* <div className="flex items-center gap-3">
                      <span className="text-blue-700 font-bold">Pembuat:</span>
                      <span>{detailData.author}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-blue-700 font-bold">Dibuat pada:</span>
                      <span>{new Date(detailData.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-blue-700 font-bold">Diperbarui pada:</span>
                      <span>{new Date(detailData.updateAt).toLocaleDateString()}</span>
                    </div> */}
                  </div>

                  {/* Biaya */}
                  <div>
                    <strong className="text-blue-700">Biaya:</strong>
                    <ul className="list-disc ml-5 mt-1 text-sm">
                      <li>IDR {Number(detailData.trainingFee).toLocaleString('id-ID')}</li>
                    </ul>
                  </div>

                  {/* Institusi */}
                  <div>
                    <strong className="text-blue-700">Institusi:</strong>
                    <ul className="list-disc ml-5 mt-1 text-sm">
                      <li>{detailData.institutionName}</li>
                    </ul>
                  </div>

                  {/* Tempat Uji Kompetensi */}
                  <div>
                    <strong className="text-blue-700">Tempat Uji Kompetensi:</strong>
                    <ul className="list-disc ml-5 mt-1 text-sm">
                      <li>{detailData.competencyTestPlace}</li>
                    </ul>
                  </div>

                  {/* Materi Pelatihan */}
                  <div>
                    <strong className="text-blue-700">Materi:</strong>
                    <ul className="list-disc ml-5 mt-1 text-sm">
                      {detailData.trainingMaterials?.map((m: any, idx: number) => (
                        <li key={idx}>{m}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Fasilitas */}
                  <div>
                    <strong className="text-blue-700">Fasilitas:</strong>
                    <ul className="list-disc ml-5 mt-1 text-sm">
                      {detailData.facilities?.map((f: any, idx: number) => (
                        <li key={idx}>{f}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Sertifikat */}
                  {detailData.certificate?.length > 0 && (
                    <div>
                      <strong className="text-blue-700">Sertifikat:</strong>
                      <ul className="list-disc ml-5 mt-1 text-sm">
                        {detailData.certificate.map((c: any, idx: number) => (
                          <li key={idx}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Status / Tombol Daftar */}
                  {isRegistered ? (
                    <div className="flex items-center justify-center gap-2 mt-4 bg-green-100 py-3 rounded-md text-green-700 font-semibold">
                      <span>Sudah Terdaftar</span>
                      <Check className="w-5 h-5" />
                    </div>
                  ) : detailData?.quotaFull ? (
                    <Button className="w-full mt-4 bg-gray-300 text-gray-500 cursor-not-allowed" disabled>
                      Kuota Penuh
                    </Button>
                  ) : (
                    <Button
                      className="w-full mt-4 bg-blue-900 hover:bg-blue-700 text-white"
                      onClick={() => handleDaftarClick(detailData.id, detailData.trainingTitle)}
                    >
                      Daftar Pelatihan
                    </Button>
                  )}
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* CONFIRM DIALOG */}
          <Dialog
            open={showConfirmDialog}
            onOpenChange={(open) => {
              setShowConfirmDialog(open);
              if (!open) {
                // Reset pesan error saat dialog ditutup
                setDialogErrorMessage(null);
              }
            }}
          >
            <DialogContent className="max-w-sm z-[9999]">
              <DialogHeader>
                <DialogTitle>
                  {dialogErrorMessage ? "Pendaftaran Gagal" : "Konfirmasi Pendaftaran"}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                {dialogErrorMessage ? (
                  <div className="flex items-center bg-red-100 text-red-700 p-3 rounded gap-2">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>Kuota pelatihan penuh</span>
                  </div>
                ) : (
                  <>
                    <p className="text-gray-700">
                      Apakah Anda ingin mendaftar pelatihan <strong>{selectedTrainingTitle}</strong>?
                    </p>

                    <div className="flex justify-end gap-3">
                      <Button
                        variant="outline"
                        onClick={() => setShowConfirmDialog(false)}
                      >
                        Batal
                      </Button>
                      <Button
                        className="bg-blue-900 hover:bg-blue-700 text-white"
                        onClick={daftarPelatihan}
                      >
                        Ya, Daftar
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </DialogContent>
          </Dialog>

        </div>
      </section>
    </>
  );
}
