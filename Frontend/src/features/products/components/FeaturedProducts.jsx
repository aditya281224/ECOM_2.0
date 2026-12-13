import { Link } from "react-router";
import ProductCard from "./ProductCard";

const MAX_FEATURED = 5;

const FeaturedProducts = ({ products, loading, onSelectProduct }) => {
  const featured = products.slice(0, MAX_FEATURED);

  return (
    <section className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-amber-500 mb-2">
            New Arrivals
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#e5e2e1]">
            Curated Highlights
          </h2>
        </div>

        <Link
          to="/collection"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors"
        >
          <span>View full collection</span>
          <span>→</span>
        </Link>
      </div>

      {loading && products.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2].map((n) => (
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
      ) : featured.length === 0 ? (
        <div className="bg-[#131313] rounded-xl border border-[#27272a] p-10 text-center">
          <p className="text-sm text-[#d8c3ad]/80">
            No products available yet. Check back soon.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedProducts;
