import { Button } from "./ui/button";
import { ArrowRight, Award, ShieldCheck } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useEffect, useState } from "react";
import homeImage from "../assets/home-image.jpg";
import '../utils/init-superadmin';

export function Hero() {

  const [countTraining, setCountTraining] = useState(0);

  const API_BASE = import.meta.env.VITE_API_BASE_URL;

  const fetchTraining = async () => {
    const body = {
      sortBy: "id",
      sortOrder: "desc",
      limit: "10",
      page: "1",
      filters: {
        trainingTitle: "",
        author: "",
      },
    };

    const res = await fetch(`${API_BASE}/api/training/pagination`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    setCountTraining(data.countData);
  };

  useEffect(() => {
    fetchTraining().catch(() => setCountTraining(0));
  }, []);


  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const stats = [
    { value: `${countTraining || 0}+`, label: "Pelatihan" },
    { value: "4+", label: "Produk" },
    { value: "50+", label: "Instruktur" },
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
      <div
        className="absolute inset-0 opacity-40"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgb(30 58 138 / 0.12) 1px, transparent 0)", backgroundSize: "32px 32px" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-sm font-medium text-blue-900 shadow-sm ring-1 ring-blue-200 backdrop-blur">
              <Award className="h-4 w-4" aria-hidden="true" />
              Unit Pelatihan Profesional PNJ
            </span>
            <h1 className="mt-6 text-4xl leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Tingkatkan Kompetensi dengan Pelatihan{" "}
              <span className="bg-gradient-to-r from-blue-900 to-blue-600 bg-clip-text text-transparent">
                Terstandar Industri
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-gray-600">
              PUTOI-TIK menyelenggarakan pelatihan dan uji kompetensi untuk mahasiswa, alumni, dan masyarakat umum.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                className="h-12 cursor-pointer bg-gradient-to-r from-blue-900 to-blue-600 px-6 text-base"
                onClick={() => scrollTo("courses")}
              >
                Lihat Pelatihan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                className="h-12 cursor-pointer border-blue-900/20 bg-white/70 px-6 text-base text-blue-900 hover:bg-white"
                onClick={() => scrollTo("services")}
              >
                Layanan Jasa
              </Button>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 divide-x divide-blue-900/10 rounded-2xl bg-white/60 py-4 shadow-sm ring-1 ring-blue-100 backdrop-blur">
              {stats.map((s) => (
                <div key={s.label} className="px-4 text-center">
                  <dt className="text-sm text-gray-600">{s.label}</dt>
                  <dd className="order-first text-2xl font-semibold text-blue-900 sm:text-3xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-blue-500 opacity-30 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-6 -left-6 h-40 w-40 rounded-full bg-blue-900 opacity-30 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/60">
              <ImageWithFallback
                src={homeImage}
                alt="Peserta pelatihan di laboratorium PUTOI-TIK"
                className="h-[320px] w-full object-cover sm:h-[460px]"
              />
            </div>
            <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-900">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-gray-900">Tempat Uji Kompetensi</p>
                <p className="text-xs text-gray-500">Fasilitas standar SKKNI</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
