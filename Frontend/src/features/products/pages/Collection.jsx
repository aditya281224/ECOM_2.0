import { useEffect, useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useProduct } from "../hook/useProduct";
import StoreNavbar from "../components/StoreNavbar";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

const Collection = () => {
  const products = useSelector((state) => state.product.products) || [];
  const { handleGetProducts } = useProduct();

  const [loading, setLoading] = useState(products.length === 0);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      await handleGetProducts();
    } catch (err) {
      setError(
        err?.response?.data?.message || "Unable to load collection right now."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
    );
  }, [products, query]);

  return (
    <div className="min-h-screen w-full bg-[#0e0e0e] text-[#e5e2e1] font-['Plus_Jakarta_Sans'] relative overflow-x-hidden">
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[42rem] h-[22rem] bg-amber-500/8 blur-[150px] rounded-full" />

      <StoreNavbar />

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-amber-500 mb-2">
            Full Catalog
          </p>
          <h1 className="text-3xl sm:text-[2.5rem] sm:leading-[3rem] font-semibold tracking-tight text-[#e5e2e1] mb-2">
            All Collection
          </h1>
          <p className="text-[0.9375rem] leading-6 text-[#d8c3ad] max-w-xl">
            Browse every piece available across our storefront.
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#27272a]/70">
          <div className="flex items-center gap-3">
            <span className="text-sm text-[#d8c3ad]">Showing</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#1c1b1b] border border-[#27272a] text-xs font-semibold text-amber-400">
              {filteredProducts.length}
            </span>
          </div>

          <div className="relative w-full sm:w-80 group">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a08e7a] group-focus-within:text-amber-400 transition-colors pointer-events-none">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search collection..."
              className="w-full rounded-lg bg-[#131313] border border-[#27272a] pl-10 pr-4 py-2 text-sm text-[#e5e2e1] placeholder:text-[#a08e7a]/50 outline-none transition-all focus:border-amber-500 focus:shadow-[0_0_0_2px_rgba(245,158,11,0.2)]"
            />
          </div>
        </div>

        {loading && products.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="bg-[#131313] rounded-xl border border-[#27272a] overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-[#1c1b1b]" />
                <div className="p-5 space-y-3">
                  <div className="h-4 w-2/3 bg-[#1c1b1b] rounded" />
                  <div className="h-3 w-full bg-[#1c1b1b] rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="bg-[#131313] rounded-xl border border-red-500/30 p-8 text-center max-w-md mx-auto my-12">
            <p className="text-sm text-red-200 mb-4">{error}</p>
            <button
              type="button"
              onClick={fetchProducts}
              className="px-5 py-2.5 rounded-lg bg-[#1c1b1b] border border-[#27272a] hover:border-amber-500/50 text-sm font-medium text-[#e5e2e1] transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-[#131313] rounded-xl border border-[#27272a] p-12 text-center max-w-lg mx-auto my-12">
            <h2 className="text-lg font-semibold text-[#e5e2e1] mb-1.5">
              {query ? "No matching products" : "No products available"}
            </h2>
            <p className="text-sm text-[#d8c3ad]/80 mb-6">
              {query
                ? `Nothing matched "${query}". Try a different search term.`
                : "Check back soon—new items are added regularly."}
            </p>
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="px-5 py-2.5 rounded-lg bg-[#1c1b1b] border border-[#27272a] text-sm font-medium text-[#e5e2e1] hover:bg-[#2a2a2a] transition-colors cursor-pointer"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onSelect={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default Collection;
