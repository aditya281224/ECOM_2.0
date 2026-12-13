import { useState } from "react";
import { formatPrice } from "./productUtils";

const ProductCard = ({ product, onSelect, badge }) => {
  const images = product?.images ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeUrl = images[activeIndex]?.url || images[0]?.url;

  return (
    <article
      onClick={() => onSelect(product)}
      className="group bg-[#131313] rounded-xl border border-[#27272a] hover:border-[#3f3f46] transition-all duration-200 overflow-hidden flex flex-col cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full bg-[#1c1b1b] overflow-hidden">
        {activeUrl ? (
          <img
            src={activeUrl}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-8 h-8 text-[#534434]"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
          </div>
        )}

        {badge && (
          <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full bg-amber-500 text-[#0e0e0e] text-[10px] font-bold tracking-wider uppercase">
            {badge}
          </span>
        )}

        {images.length > 1 && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0e0e0e]/80 backdrop-blur-md border border-[#27272a] text-[11px] font-medium text-[#e5e2e1]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-3.5 h-3.5 text-amber-400"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
            {images.length}
          </span>
        )}
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div
          className="flex items-center gap-1.5 px-5 pt-3.5"
          onClick={(e) => e.stopPropagation()}
        >
          {images.slice(0, 7).map((img, idx) => (
            <button
              key={img._id || img.url || idx}
              type="button"
              aria-label={`View image ${idx + 1} of ${product.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`w-8 h-8 rounded-md overflow-hidden border transition-all cursor-pointer shrink-0 ${
                idx === activeIndex
                  ? "border-amber-500 ring-1 ring-amber-500/40"
                  : "border-[#27272a] opacity-60 hover:opacity-100"
              }`}
            >
              <img src={img.url} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-3 mb-1.5">
            <h3 className="text-base font-semibold text-[#e5e2e1] leading-snug line-clamp-1 group-hover:text-amber-400 transition-colors">
              {product.title}
            </h3>
            <span className="shrink-0 text-sm font-semibold text-amber-400">
              {formatPrice(product.price)}
            </span>
          </div>
          <p className="text-[0.8125rem] leading-5 text-[#d8c3ad]/80 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="pt-3 border-t border-[#27272a]/70 flex items-center justify-between text-xs text-[#a08e7a]">
          <span>View details</span>
          <span className="text-amber-500/80 group-hover:translate-x-0.5 transition-transform">
            →
          </span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
