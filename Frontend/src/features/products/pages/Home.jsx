import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useProduct } from "../hook/useProduct";
import StoreNavbar from "../components/StoreNavbar";
import HeroSlider from "../components/HeroSlider";
import FeaturedProducts from "../components/FeaturedProducts";
import BestsellerSection from "../components/BestsellerSection";
import ProductModal from "../components/ProductModal";

const Home = () => {
  const products = useSelector((state) => state.product.products) || [];
  const { handleGetProducts } = useProduct();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      await handleGetProducts();
    } catch (err) {
      setError(
        err?.response?.data?.message || "Unable to load products right now."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#0e0e0e] text-[#e5e2e1] font-['Plus_Jakarta_Sans'] relative overflow-x-hidden">
      {/* Ambient golden glow */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[42rem] h-[22rem] bg-amber-500/8 blur-[150px] rounded-full" />

      <StoreNavbar />

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12 space-y-16 sm:space-y-20">
        {/* Section 1: Fashion Statement Slider */}
        <HeroSlider />

        {error ? (
          <div className="bg-[#131313] rounded-xl border border-red-500/30 p-8 text-center max-w-md mx-auto">
            <p className="text-sm text-red-200 mb-4">{error}</p>
            <button
              type="button"
              onClick={fetchProducts}
              className="px-5 py-2.5 rounded-lg bg-[#1c1b1b] border border-[#27272a] hover:border-amber-500/50 text-sm font-medium text-[#e5e2e1] transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {/* Section 2: Featured Products (max 5) */}
            <FeaturedProducts
              products={products}
              loading={loading}
              onSelectProduct={setSelectedProduct}
            />

            {/* Section 3: Bestsellers */}
            <BestsellerSection
              products={products}
              loading={loading}
              onSelectProduct={setSelectedProduct}
            />
          </>
        )}
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default Home;
