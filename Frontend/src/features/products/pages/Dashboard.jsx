import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import { useProduct } from "../hook/useProduct";

const Icons = {
    plus: (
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
            <path d="M5 12h14" />
            <path d="M12 5v14" />
        </svg>
    ),
    search: (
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
    ),
    package: (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-8 h-8 text-amber-500/80"
        >
            <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
            <path d="M12 22V12" />
            <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" />
            <path d="m7.5 4.27 9 5.15" />
        </svg>
    ),
    imageFallback: (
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
    ),
    layers: (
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
    ),
};

function formatPrice(price) {
    const amount = Number(price?.amount ?? 0);
    const currency = price?.currency || "INR";
    try {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency,
            maximumFractionDigits: 2,
        }).format(amount);
    } catch {
        return `${currency} ${amount}`;
    }
}

function formatDate(dateString) {
    if (!dateString) return "";
    try {
        return new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        }).format(new Date(dateString));
    } catch {
        return "";
    }
}

const ProductCard = ({ product }) => {
    const images = product?.images ?? [];
    const [activeIndex, setActiveIndex] = useState(0);
    const activeUrl = images[activeIndex]?.url || images[0]?.url;

    return (
        <article className="group bg-[#131313] rounded-xl border border-[#27272a] hover:border-[#3f3f46] transition-all duration-200 overflow-hidden flex flex-col">
            {/* Image showcase */}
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
                        {Icons.imageFallback}
                    </div>
                )}

                {/* Photo count badge */}
                {images.length > 1 && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0e0e0e]/80 backdrop-blur-md border border-[#27272a] text-[11px] font-medium text-[#e5e2e1]">
                        {Icons.layers}
                        {images.length}
                    </span>
                )}
            </div>

            {/* Thumbnail strip if multiple images */}
            {images.length > 1 && (
                <div className="flex items-center gap-1.5 px-5 pt-3.5">
                    {images.slice(0, 7).map((img, idx) => (
                        <button
                            key={img._id || img.url || idx}
                            type="button"
                            aria-label={`View image ${idx + 1} of ${product.title}`}
                            onClick={() => setActiveIndex(idx)}
                            className={`w-9 h-9 rounded-md overflow-hidden border transition-all cursor-pointer shrink-0 ${idx === activeIndex
                                ? "border-amber-500 ring-1 ring-amber-500/40"
                                : "border-[#27272a] opacity-60 hover:opacity-100"
                                }`}
                        >
                            <img
                                src={img.url}
                                alt=""
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}

            {/* Details */}
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                    <div className="flex items-start justify-between gap-3 mb-1.5">
                        <h2 className="text-base font-semibold text-[#e5e2e1] leading-snug line-clamp-1">
                            {product.title}
                        </h2>
                        <span className="shrink-0 text-sm font-semibold text-amber-400">
                            {formatPrice(product.price)}
                        </span>
                    </div>
                    <p className="text-[0.8125rem] leading-5 text-[#d8c3ad]/80 line-clamp-2">
                        {product.description}
                    </p>
                </div>

                <div className="pt-3 border-t border-[#27272a]/70 flex items-center justify-between text-xs text-[#a08e7a]">
                    <span>Added {formatDate(product.createdAt)}</span>
                    <span className="font-mono text-[11px] text-[#a08e7a]/70">
                        #{product._id?.slice(-6)}
                    </span>
                </div>
            </div>
        </article>
    );
};

const Dashboard = () => {
    const { handleGetSellerProduct } = useProduct();
    const sellerProducts = useSelector((state) => state.product.sellerProducts);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [query, setQuery] = useState("");

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError(null);
            await handleGetSellerProduct();
        } catch (err) {
            setError(
                err?.response?.data?.message || "Unable to load your products right now."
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
        if (!q) return sellerProducts;
        return sellerProducts.filter(
            (p) =>
                p.title?.toLowerCase().includes(q) ||
                p.description?.toLowerCase().includes(q)
        );
    }, [sellerProducts, query]);

    return (
        <div className="min-h-screen w-full bg-[#0e0e0e] text-[#e5e2e1] font-['Plus_Jakarta_Sans'] relative overflow-x-hidden">
            {/* Subtle ambient golden glow */}
            <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[40rem] h-[22rem] bg-amber-500/8 blur-[150px] rounded-full" />

            <main className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
                {/* Header */}
                <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
                    <div>
                        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-amber-500 mb-2">
                            Seller Studio
                        </p>
                        <h1 className="text-3xl sm:text-[2.5rem] sm:leading-[3rem] font-semibold tracking-tight text-[#e5e2e1] mb-2">
                            Your Catalog
                        </h1>
                        <p className="text-[0.9375rem] leading-6 text-[#d8c3ad]">
                            Manage and preview all products published under your storefront.
                        </p>
                    </div>

                    <Link
                        to="/seller/create-product"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0e0e0e] text-sm font-semibold transition-all duration-200 active:scale-[0.98] hover:shadow-[0_0_16px_rgba(245,158,11,0.3)] shrink-0"
                    >
                        {Icons.plus}
                        <span>New Product</span>
                    </Link>
                </header>

                {/* Toolbar: Count + Search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#27272a]/70">
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-[#d8c3ad]">Total Products</span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#1c1b1b] border border-[#27272a] text-xs font-semibold text-amber-400">
                            {sellerProducts.length}
                        </span>
                    </div>

                    <div className="relative w-full sm:w-72 group">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a08e7a] group-focus-within:text-amber-400 transition-colors pointer-events-none">
                            {Icons.search}
                        </span>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search products..."
                            className="w-full rounded-lg bg-[#131313] border border-[#27272a] pl-10 pr-4 py-2 text-sm text-[#e5e2e1] placeholder:text-[#a08e7a]/50 outline-none transition-all focus:border-amber-500 focus:shadow-[0_0_0_2px_rgba(245,158,11,0.2)]"
                        />
                    </div>
                </div>

                {/* Content states */}
                {loading && sellerProducts.length === 0 ? (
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
                                    <div className="h-3 w-1/2 bg-[#1c1b1b] rounded" />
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
                        <div className="w-14 h-14 rounded-full bg-[#1c1b1b] border border-[#27272a] flex items-center justify-center mx-auto mb-4">
                            {Icons.package}
                        </div>
                        <h2 className="text-lg font-semibold text-[#e5e2e1] mb-1.5">
                            {query ? "No matching products" : "No products yet"}
                        </h2>
                        <p className="text-sm text-[#d8c3ad]/80 mb-6">
                            {query
                                ? `Nothing matched "${query}". Try a different search term.`
                                : "Create your first listing to start showcasing your items to buyers."}
                        </p>
                        {query ? (
                            <button
                                type="button"
                                onClick={() => setQuery("")}
                                className="px-5 py-2.5 rounded-lg bg-[#1c1b1b] border border-[#27272a] text-sm font-medium text-[#e5e2e1] hover:bg-[#2a2a2a] transition-colors cursor-pointer"
                            >
                                Clear Search
                            </button>
                        ) : (
                            <Link
                                to="/seller/create-product"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0e0e0e] text-sm font-semibold transition-colors"
                            >
                                {Icons.plus}
                                <span>Create Product</span>
                            </Link>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
