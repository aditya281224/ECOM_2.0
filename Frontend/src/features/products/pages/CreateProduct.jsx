import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { useProduct } from "../hook/useProduct";

const MAX_IMAGES = 7;

const CURRENCIES = ["USD", "INR", "EUR", "GBP"];

const INITIAL_FORM = {
    title: "",
    description: "",
    amount: "",
    currency: "INR",
};

const Icons = {
    upload: (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 text-amber-500"
        >
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
    ),
    close: (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3.5 h-3.5"
        >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
        </svg>
    ),
    chevron: (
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
            <path d="m6 9 6 6 6-6" />
        </svg>
    ),
    check: (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 text-amber-500 shrink-0"
        >
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    ),
};

const CreateProduct = () => {
    const { handleCreateProduct } = useProduct();
    const navigate = useNavigate();

    const [form, setForm] = useState(INITIAL_FORM);
    const [images, setImages] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [notice, setNotice] = useState(null);

    const fileInputRef = useRef(null);
    const imagesRef = useRef(images);
    imagesRef.current = images;

    useEffect(() => {
        return () => {
            imagesRef.current.forEach((item) => URL.revokeObjectURL(item.preview));
        };
    }, []);

    const showNotice = useCallback((message, isError = false) => {
        setNotice({ message, isError });
        setTimeout(() => setNotice(null), 3200);
    }, []);

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }, []);

    const addFiles = useCallback(
        (fileList) => {
            const validFiles = Array.from(fileList).filter((f) =>
                f.type.startsWith("image/")
            );
            if (!validFiles.length) return;

            setImages((prev) => {
                const remaining = MAX_IMAGES - prev.length;
                if (remaining <= 0) {
                    showNotice(`Maximum of ${MAX_IMAGES} images allowed.`, true);
                    return prev;
                }
                if (validFiles.length > remaining) {
                    showNotice(
                        `Only ${MAX_IMAGES} images allowed. Extra files were skipped.`,
                        true
                    );
                }
                const next = validFiles.slice(0, remaining).map((file) => ({
                    id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
                    file,
                    preview: URL.createObjectURL(file),
                }));
                return [...prev, ...next];
            });
        },
        [showNotice]
    );

    const removeImage = useCallback((index) => {
        setImages((prev) => {
            const target = prev[index];
            if (target) URL.revokeObjectURL(target.preview);
            return prev.filter((_, i) => i !== index);
        });
    }, []);

    const handleReset = useCallback(() => {
        setForm(INITIAL_FORM);
        setImages((prev) => {
            prev.forEach((item) => URL.revokeObjectURL(item.preview));
            return [];
        });
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submitting) return;

        const formData = new FormData();
        formData.append("title", form.title.trim());
        formData.append("description", form.description.trim());
        formData.append("amount", form.amount);
        formData.append("currency", form.currency);
        images.forEach((item) => {
            formData.append("images", item.file);
        });

        try {
            setSubmitting(true);
            await handleCreateProduct(formData);
            showNotice("Product published to catalog.");
            handleReset();
        } catch (err) {
            showNotice(
                err?.response?.data?.message || "Failed to publish product.",
                true
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#0e0e0e] text-[#e5e2e1] font-['Plus_Jakarta_Sans'] relative overflow-x-hidden">
            {/* Subtle ambient golden glow */}
            <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[36rem] h-[22rem] bg-amber-500/8 blur-[140px] rounded-full" />

            <main className="relative z-10 w-full max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-16">
                {/* Page Header */}
                <header className="mb-10 sm:mb-12">
                    <p className="text-xs font-semibold tracking-[0.14em] uppercase text-amber-500 mb-2">
                        Seller Studio
                    </p>
                    <h1 className="text-3xl sm:text-[2.5rem] sm:leading-[3rem] font-semibold tracking-tight text-[#e5e2e1] mb-2.5">
                        Create Product
                    </h1>
                    <p className="text-[0.9375rem] leading-6 text-[#d8c3ad] max-w-xl">
                        Add a new item to your catalog. Provide clear details, transparent
                        pricing, and high-resolution imagery.
                    </p>
                </header>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Section 1: Core Details */}
                    <section className="bg-[#131313] rounded-xl border border-[#27272a] p-6 sm:p-8 space-y-6">
                        <div>
                            <label
                                htmlFor="product-title"
                                className="block text-sm font-medium text-[#e5e2e1] mb-2"
                            >
                                Product Title
                            </label>
                            <input
                                id="product-title"
                                name="title"
                                type="text"
                                required
                                value={form.title}
                                onChange={handleChange}
                                placeholder="e.g., Chronograph Field Watch — Titanium Edition"
                                className="w-full rounded-lg bg-[#1c1b1b] border border-[#27272a] px-4 py-3 text-[0.9375rem] text-[#e5e2e1] placeholder:text-[#a08e7a]/50 outline-none transition-all duration-200 focus:border-amber-500 focus:shadow-[0_0_0_2px_rgba(245,158,11,0.25)]"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="product-description"
                                className="block text-sm font-medium text-[#e5e2e1] mb-2"
                            >
                                Description
                            </label>
                            <textarea
                                id="product-description"
                                name="description"
                                rows={5}
                                required
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Describe materials, craftsmanship, dimensions, and key specifications..."
                                className="w-full rounded-lg bg-[#1c1b1b] border border-[#27272a] px-4 py-3 text-[0.9375rem] text-[#e5e2e1] placeholder:text-[#a08e7a]/50 outline-none transition-all duration-200 resize-y focus:border-amber-500 focus:shadow-[0_0_0_2px_rgba(245,158,11,0.25)]"
                            />
                        </div>
                    </section>

                    {/* Section 2: Pricing */}
                    <section className="bg-[#131313] rounded-xl border border-[#27272a] p-6 sm:p-8">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="price-amount"
                                    className="block text-sm font-medium text-[#e5e2e1] mb-2"
                                >
                                    Price Amount
                                </label>
                                <input
                                    id="price-amount"
                                    name="amount"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    required
                                    value={form.amount}
                                    onChange={handleChange}
                                    placeholder="0.00"
                                    className="w-full rounded-lg bg-[#1c1b1b] border border-[#27272a] px-4 py-3 text-[0.9375rem] text-[#e5e2e1] placeholder:text-[#a08e7a]/50 outline-none transition-all duration-200 focus:border-amber-500 focus:shadow-[0_0_0_2px_rgba(245,158,11,0.25)]"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="price-currency"
                                    className="block text-sm font-medium text-[#e5e2e1] mb-2"
                                >
                                    Price Currency
                                </label>
                                <div className="relative">
                                    <select
                                        id="price-currency"
                                        name="currency"
                                        value={form.currency}
                                        onChange={handleChange}
                                        className="w-full appearance-none rounded-lg bg-[#1c1b1b] border border-[#27272a] pl-4 pr-10 py-3 text-[0.9375rem] text-[#e5e2e1] outline-none cursor-pointer transition-all duration-200 focus:border-amber-500 focus:shadow-[0_0_0_2px_rgba(245,158,11,0.25)]"
                                    >
                                        {CURRENCIES.map((code) => (
                                            <option key={code} value={code}>
                                                {code}
                                            </option>
                                        ))}
                                    </select>
                                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#a08e7a]">
                                        {Icons.chevron}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 3: Product Images (up to 7) */}
                    <section className="bg-[#131313] rounded-xl border border-[#27272a] p-6 sm:p-8 space-y-5">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <h2 className="text-sm font-medium text-[#e5e2e1]">
                                    Product Images
                                </h2>
                                <p className="text-[0.8125rem] text-[#d8c3ad] mt-0.5">
                                    Upload up to 7 high-resolution images. PNG, JPG, or WEBP.
                                </p>
                            </div>
                            <span className="shrink-0 inline-flex items-center px-3 py-1 rounded-lg bg-[#1c1b1b] border border-[#27272a] text-xs font-semibold text-amber-400">
                                {images.length} / {MAX_IMAGES} images
                            </span>
                        </div>

                        {/* Dropzone */}
                        <div
                            role="button"
                            tabIndex={0}
                            aria-label="Upload product images"
                            onClick={() => fileInputRef.current?.click()}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    fileInputRef.current?.click();
                                }
                            }}
                            onDragOver={(e) => {
                                e.preventDefault();
                                setIsDragging(true);
                            }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={(e) => {
                                e.preventDefault();
                                setIsDragging(false);
                                if (e.dataTransfer.files?.length) {
                                    addFiles(e.dataTransfer.files);
                                }
                            }}
                            className={`group flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-10 text-center cursor-pointer transition-all duration-200 ${isDragging
                                ? "border-amber-500 bg-[#1c1b1b]"
                                : "border-[#534434] bg-[#1c1b1b]/50 hover:border-amber-500/70 hover:bg-[#1c1b1b]"
                                }`}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                multiple
                                className="sr-only"
                                onChange={(e) => {
                                    if (e.target.files?.length) {
                                        addFiles(e.target.files);
                                        e.target.value = "";
                                    }
                                }}
                            />
                            <div className="w-11 h-11 rounded-full bg-[#201f1f] flex items-center justify-center mb-3 border border-[#27272a] group-hover:border-amber-500/50 transition-colors">
                                {Icons.upload}
                            </div>
                            <p className="text-sm font-medium text-[#e5e2e1] mb-1">
                                Click to upload or drag and drop
                            </p>
                            <p className="text-[0.8125rem] text-[#a08e7a]">
                                Recommended 1:1 or 4:3 aspect ratio
                            </p>
                        </div>

                        {/* Preview Grid */}
                        {images.length > 0 && (
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
                                {images.map((item, idx) => (
                                    <div
                                        key={item.id}
                                        className="group relative aspect-square rounded-lg overflow-hidden bg-[#1c1b1b] border border-[#27272a]"
                                    >
                                        <img
                                            src={item.preview}
                                            alt={item.file.name}
                                            className="w-full h-full object-cover"
                                        />
                                        <button
                                            type="button"
                                            aria-label={`Remove ${item.file.name}`}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeImage(idx);
                                            }}
                                            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#0e0e0e]/85 text-[#e5e2e1] border border-[#27272a] flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-red-950 hover:text-red-200 hover:border-red-800 transition-all duration-150 cursor-pointer"
                                        >
                                            {Icons.close}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Action Footer */}
                    <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => {
                                handleReset();
                                navigate(-1);
                            }}
                            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#1c1b1b] border border-[#27272a] text-sm font-medium text-[#e5e2e1] hover:bg-[#2a2a2a] hover:border-[#3f3f46] transition-all duration-200 active:scale-[0.98] cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full sm:w-auto px-7 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-[#0e0e0e] text-sm font-semibold transition-all duration-200 active:scale-[0.98] hover:shadow-[0_0_16px_rgba(245,158,11,0.3)] cursor-pointer"
                        >
                            {submitting ? "Publishing..." : "Publish Product"}
                        </button>
                    </div>
                </form>
            </main>

            {/* Toast Notice */}
            {notice && (
                <div
                    className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#201f1f] border text-[0.8125rem] shadow-2xl ${notice.isError
                        ? "border-red-500/40 text-red-200"
                        : "border-amber-500/40 text-[#e5e2e1]"
                        }`}
                >
                    {!notice.isError && Icons.check}
                    <span>{notice.message}</span>
                </div>
            )}
        </div>
    );
};

export default CreateProduct;