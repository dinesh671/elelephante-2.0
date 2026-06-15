import { Link } from "react-router";

const exploreLinks = [
  { label: "Heritage", href: "/story" },
  { label: "New Arrivals", href: "/shop" },
  { label: "Leather Care", href: "/shop" },
  { label: "Sustainability", href: "/story" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Shipping & Returns", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-(--surface-container) border-t border-(--outline-variant)">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-5 md:px-8 py-30 max-w-7xl mx-auto">
        <div className="md:col-span-1">
          <div className="font-display text-headline-md font-bold text-(--charcoal-obsidian) mb-6">
            EL ELEPHANTE
          </div>
          <p className="text-body-md text-(--on-surface-variant) mb-8">
            Crafting timeless artifacts for the modern world. Built to last,
            designed to inspire.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-(--on-surface-variant) hover:text-(--leather-tan) transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="text-(--on-surface-variant) hover:text-(--leather-tan) transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-label-caps text-(--charcoal-obsidian) mb-6">EXPLORE</h4>
          <ul className="space-y-4 text-body-md text-(--on-surface-variant)">
            {exploreLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="hover:text-(--leather-tan) transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-label-caps text-(--charcoal-obsidian) mb-6">LEGAL</h4>
          <ul className="space-y-4 text-body-md text-(--on-surface-variant)">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-(--leather-tan) transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-label-caps text-(--charcoal-obsidian) mb-6">CONTACT</h4>
          <ul className="space-y-4 text-body-md text-(--on-surface-variant)">
            <li>77 Nicholas Drive W, Des Plaines, IL</li>
            <li>
              <a href="mailto:support@elelephante.com" className="hover:text-(--leather-tan) transition-colors">
                support@elelephante.com
              </a>
            </li>
            <li>
              <a href="tel:+15550000000" className="hover:text-(--leather-tan) transition-colors">
                +1 (555) 000-0000
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="px-5 md:px-8 py-2 border-t border-(--outline-variant)/20 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="text-[10px] tracking-[0.15em] font-semibold text-(--outline)">
          &copy; 2024 El Elephante. Designed by Richard Creatives.
        </span>
        <span className="text-[10px] tracking-[0.15em] font-semibold text-(--outline)">
          MADE WITH INTEGRITY
        </span>
      </div>
    </footer>
  );
}
