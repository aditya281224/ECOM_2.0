import { useState, useEffect } from "react";
import { formatPrice } from "./productUtils";

const ProductModal = ({ product, onClose }) => {
  const images = product?.images ?? [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product?._id]);

  if (!product) return null;

  const activeUrl = images[activeIndex]?.url || images[0]?.url;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#131313] border border-[#27272a] rounded-2xl overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close product preview"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#0e0e0e]/85 border border-[#27272a] text-[#e5e2e1] hover:border-amber-500/50 flex items-center justify-center cursor-pointer transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <div className="aspect-[16/10] w-full bg-[#1c1b1b] overflow-hidden">
          {activeUrl ? (
            <img
              src={activeUrl}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#534434]">
              No image available
            </div>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex items-center gap-2 px-6 pt-4 overflow-x-auto">
            {images.map((img, idx) => (
              <button
                key={img._id || img.url || idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-12 h-12 rounded-lg overflow-hidden border shrink-0 cursor-pointer transition-all ${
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

        <div className="p-6 sm:p-8 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#e5e2e1]">
              {product.title}
            </h2>
            <span className="shrink-0 text-lg font-semibold text-amber-400">
              {formatPrice(product.price)}
            </span>
          </div>
          <p className="text-sm leading-6 text-[#d8c3ad]">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
