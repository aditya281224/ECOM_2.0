import ProductCard from "./ProductCard";

const BestsellerSection = ({ products, loading, onSelectProduct }) => {
  if (!loading && products.length === 0) return null;

  return (
    <section className="space-y-8 pt-6 border-t border-[#27272a]/60">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-amber-500 mb-2">
            Most Loved
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#e5e2e1]">
            Bestsellers
          </h2>
        </div>
        <p className="text-sm text-[#d8c3ad]/80 max-w-sm">
          Signature pieces consistently chosen by our community.
        </p>
      </div>

      {loading && products.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1].map((n) => (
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
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onSelect={onSelectProduct}
              badge="Bestseller"
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default BestsellerSection;
