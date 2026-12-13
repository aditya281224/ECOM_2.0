import { Link, useLocation } from "react-router";

const StoreNavbar = () => {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0e0e0e]/85 backdrop-blur-xl border-b border-[#27272a]/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#1c1b1b] border border-[#27272a] flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-amber-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-[0.14em] uppercase text-[#e5e2e1]">
            AURA
          </span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/collection"
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
              pathname === "/collection"
                ? "text-amber-400 bg-[#1c1b1b]"
                : "text-[#d8c3ad] hover:text-[#e5e2e1] hover:bg-[#1c1b1b]"
            }`}
          >
            Collection
          </Link>
          <Link
            to="/seller/dashboard"
            className="hidden sm:inline-flex px-3.5 py-2 rounded-lg text-xs font-medium text-[#d8c3ad] hover:text-[#e5e2e1] hover:bg-[#1c1b1b] transition-colors"
          >
            Seller Studio
          </Link>
          <Link
            to="/login"
            className="px-3.5 py-2 rounded-lg text-xs font-medium text-[#d8c3ad] hover:text-[#e5e2e1] hover:bg-[#1c1b1b] transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#0e0e0e] text-xs font-semibold transition-all"
          >
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default StoreNavbar;
