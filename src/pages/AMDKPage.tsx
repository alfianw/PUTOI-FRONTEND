import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ProductsSection } from '../components/putoi/ProductsSection';

// Halaman AMDK memakai section produk yang sama dengan halaman PUTOI-TIK (sebelumnya halaman kosong)
export default function AMDKPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <ProductsSection />
      </main>
      <Footer />
    </div>
  );
}
