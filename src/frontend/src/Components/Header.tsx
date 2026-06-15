import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";

export default function Header() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isLandingPage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isLandingPage && !scrolled;

  const navItems = ["Home", "Shop", "Story", "Contact"];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isTransparent
          ? "bg-transparent"
          : "bg-(--background)/95 backdrop-blur-md shadow-sm"
      }`}
    >
      <div className="flex justify-between items-center px-5 md:px-8 py-2 w-full max-w-7xl mx-auto">
        <Link
          to="/"
          className={`font-display text-headline-lg font-bold tracking-tighter transition-colors duration-500 ${
            isTransparent ? "text-(--parchment-white)" : "text-(--charcoal-obsidian)"
          }`}
        >
          EL ELEPHANTE
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : item.toLowerCase()}
              onClick={() => setActive(item)}
              className={`text-label-caps tracking-[0.15em] transition-colors duration-300 ${
                active === item
                  ? "text-(--cognac-heritage) font-bold border-b border-(--cognac-heritage) pb-1"
                  : isTransparent
                    ? "text-(--parchment-white)/80 hover:text-(--champagne-gold)"
                    : "text-(--on-surface-variant) hover:text-(--cognac-heritage)"
              }`}
            >
              {item}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className={`hover:text-(--cognac-heritage) transition-all active:opacity-80 ${isTransparent ? "text-(--parchment-white)" : "text-(--on-background)"}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <button className={`hover:text-(--cognac-heritage) transition-all active:opacity-80 ${isTransparent ? "text-(--parchment-white)" : "text-(--on-background)"}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </button>
          <button className={`md:hidden ${isTransparent ? "text-(--parchment-white)" : "text-(--on-background)"}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
