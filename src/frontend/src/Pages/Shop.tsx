import { useEffect } from "react";

const BASE = "https://el-elephant.vercel.app/assests";

const editorial = [
  {
    id: 1,
    sku: "EL-MWA-006-DBR",
    name: "The Heritage Bifold",
    tagline: "Where legacy meets utility.",
    image: `${BASE}/products/EL-MWA-006-DBR/1.jpg`,
    secondImage: `${BASE}/products/EL-MWA-006-DBR/2.jpg`,
    badge: "Editor's Pick",
  },
  {
    id: 2,
    sku: "EL-MWA-005-BLA",
    name: "Shadow Stealth",
    tagline: "Invisible protection. Visible craft.",
    image: `${BASE}/products/EL-MWA-005-BLA/1.jpg`,
    secondImage: `${BASE}/products/EL-MWA-005-BLA/3.jpg`,
  },
  {
    id: 3,
    sku: "EL-MWA-003-TAN",
    name: "Tan Artisan",
    tagline: "Sun-warmed leather, hand-stitched soul.",
    image: `${BASE}/products/EL-MWA-003-TAN/1.jpg`,
    secondImage: `${BASE}/products/EL-MWA-003-TAN/2.jpg`,
  },
  {
    id: 4,
    sku: "EL-MWA-004-OLI",
    name: "Olive Field Slim",
    tagline: "For the ones who travel light.",
    image: `${BASE}/products/EL-MWA-004-OLI/IMG_0825.jpg`,
    secondImage: `${BASE}/products/EL-MWA-004-OLI/IMG_0827.jpg`,
  },
  {
    id: 5,
    sku: "EL-MWA-002-BRO",
    name: "Classic Russet",
    tagline: "Tradition you can carry.",
    image: `${BASE}/products/EL-MWA-002-BRO/1.jpg`,
    secondImage: `${BASE}/products/EL-MWA-002-BRO/2.jpg`,
  },
  {
    id: 6,
    sku: "EL-MWA-005-GRE",
    name: "Slate Grey Minimal",
    tagline: "Quiet confidence, daily.",
    image: `${BASE}/products/EL-MWA-005-GRE/1.jpg`,
    secondImage: `${BASE}/products/EL-MWA-005-GRE/2.jpg`,
  },
];

export default function Shop() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      {/* Editorial Hero */}
      <section className="relative h-[70vh] min-h-125 flex items-end overflow-hidden bg-(--charcoal-obsidian)">
        <div className="absolute inset-0">
          <img
            src={`${BASE}/slider01.jpg`}
            alt="Collection hero"
            className="w-full h-full object-cover opacity-50 scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 pb-16">
          <span className="text-label-caps text-(--champagne-gold) tracking-[0.3em] block mb-4">
            VOLUME I — 2024
          </span>
          <h1 className="text-display-lg text-(--parchment-white) max-w-3xl">
            The Collection
          </h1>
          <p className="text-body-lg text-(--surface-variant) mt-4 max-w-lg">
            Each piece tells a story of patience, precision, and provenance.
            This is not fast fashion — this is forever.
          </p>
        </div>
      </section>

      {/* Editorial Spread 1 — Full Width Feature */}
      <section className="reveal py-30 bg-(--background)">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 relative group overflow-hidden">
              <div className="aspect-3/4 lg:aspect-4/3 overflow-hidden">
                <img
                  src={editorial[0].image}
                  alt={editorial[0].name}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                />
              </div>
              <div className="absolute top-6 left-6">
                <span className="bg-(--cognac-heritage) text-white text-sku-id px-4 py-2 uppercase tracking-wider">
                  {editorial[0].badge}
                </span>
              </div>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <span className="text-sku-id text-(--outline) block mb-3">
                {editorial[0].sku}
              </span>
              <h2 className="font-display text-headline-lg text-(--charcoal-obsidian) mb-4">
                {editorial[0].name}
              </h2>
              <p className="text-body-lg text-(--on-surface-variant) italic mb-6">
                "{editorial[0].tagline}"
              </p>
              <div className="w-16 h-px bg-(--cognac-heritage) mb-6" />
              <p className="text-body-md text-(--on-surface-variant) leading-relaxed mb-8">
                A timeless bifold crafted from full-grain heritage leather. The natural
                tanning process ensures each piece ages gracefully, developing a rich
                patina that tells your unique story. Six card slots, two bill compartments,
                and a hidden pocket for the essentials you carry closest.
              </p>
              <a href="#" className="btn btn-primary inline-block">
                VIEW ON EBAY
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Quote Break */}
      <section className="py-20 bg-(--surface-container-low)">
        <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-(--outline-variant) mx-auto mb-6 opacity-40">
            <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
          </svg>
          <blockquote className="font-display text-headline-lg text-(--charcoal-obsidian) italic leading-snug">
            "We don't chase trends. We craft heirlooms."
          </blockquote>
          <p className="text-label-caps text-(--outline) mt-6 tracking-widest">
            — THE ELEPHANTE WORKSHOP
          </p>
        </div>
      </section>

      {/* Editorial Spread 2 — Asymmetric Duo */}
      <section className="reveal py-30 bg-(--background)">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden aspect-3/4 mb-6">
                <img
                  src={editorial[1].image}
                  alt={editorial[1].name}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-label-caps text-white/80 mb-2">RFID PROTECTED</p>
                  <p className="text-body-md text-white/70">
                    Advanced shielding woven into every layer.
                  </p>
                </div>
              </div>
              <span className="text-sku-id text-(--outline) block mb-2">{editorial[1].sku}</span>
              <h3 className="font-display text-headline-md text-(--charcoal-obsidian) mb-1">
                {editorial[1].name}
              </h3>
              <p className="text-body-md text-(--on-surface-variant) italic">
                {editorial[1].tagline}
              </p>
              <a href="#" className="text-label-caps text-(--cognac-heritage) border-b border-(--cognac-heritage) pb-1 mt-4 inline-block hover:text-(--leather-tan) hover:border-(--leather-tan) transition-colors">
                View on eBay
              </a>
            </div>

            <div className="group cursor-pointer md:pb-24">
              <div className="relative overflow-hidden aspect-square mb-6">
                <img
                  src={editorial[2].image}
                  alt={editorial[2].name}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <span className="text-sku-id text-(--outline) block mb-2">{editorial[2].sku}</span>
              <h3 className="font-display text-headline-md text-(--charcoal-obsidian) mb-1">
                {editorial[2].name}
              </h3>
              <p className="text-body-md text-(--on-surface-variant) italic">
                {editorial[2].tagline}
              </p>
              <a href="#" className="text-label-caps text-(--cognac-heritage) border-b border-(--cognac-heritage) pb-1 mt-4 inline-block hover:text-(--leather-tan) hover:border-(--leather-tan) transition-colors">
                View on eBay
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full-bleed Interstitial */}
      <section className="relative h-[50vh] min-h-100 flex items-center justify-center overflow-hidden">
        <img
          src={`${BASE}/slider02.jpg`}
          alt="Texture detail"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-(--charcoal-obsidian)/70" />
        <div className="relative z-10 text-center px-5">
          <h2 className="font-display text-display-lg text-(--parchment-white) mb-4">
            13
          </h2>
          <p className="text-label-caps text-(--champagne-gold) tracking-[0.3em]">
            PIECES IN THIS COLLECTION
          </p>
        </div>
      </section>

      {/* Editorial Spread 3 — Three-up Grid */}
      <section className="reveal py-30 bg-(--background)">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="mb-12">
            <span className="text-label-caps text-(--outline) tracking-widest block mb-3">
              CONTINUED
            </span>
            <h2 className="font-display text-headline-lg text-(--charcoal-obsidian)">
              More from the Workshop
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {editorial.slice(3).map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative overflow-hidden aspect-4/5 mb-5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-label-caps text-white tracking-wider">
                      View Details →
                    </p>
                  </div>
                </div>
                <span className="text-sku-id text-(--outline) block mb-2">{product.sku}</span>
                <h3 className="font-display text-xl text-(--charcoal-obsidian) mb-1">
                  {product.name}
                </h3>
                <p className="text-body-md text-(--on-surface-variant) italic">
                  {product.tagline}
                </p>
                <a href="#" className="text-label-caps text-(--cognac-heritage) border-b border-(--cognac-heritage) pb-1 mt-3 inline-block hover:text-(--leather-tan) hover:border-(--leather-tan) transition-colors">
                  View on eBay
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy + Final CTA */}
      <section className="reveal py-30 bg-(--parchment-white)">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-label-caps text-(--champagne-gold) tracking-widest block mb-4">
                THE PROCESS
              </span>
              <h2 className="font-display text-headline-lg text-(--charcoal-obsidian) mb-6">
                Built to Outlive Trends.
              </h2>
              <p className="text-body-md text-(--on-surface-variant) leading-relaxed mb-6">
                Every stitch is a promise of longevity. Our full-grain leathers develop
                a unique patina over time, making every wallet a personal archive of your
                journey. No two pieces age the same — that's by design.
              </p>
              <p className="text-body-md text-(--on-surface-variant) leading-relaxed mb-8">
                We source only vegetable-tanned hides from family-run tanneries.
                The process takes weeks, not hours. The result lasts decades, not seasons.
              </p>
              <a href="/story" className="inline-flex items-center gap-3 text-label-caps text-(--cognac-heritage) hover:gap-5 transition-all duration-300">
                <span>Read our story</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-3/4 overflow-hidden">
                <img
                  src={`${BASE}/products/EL-MWA-007-RBR/1.jpg`}
                  alt="Russet Brown detail"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1.5s]"
                />
              </div>
              <div className="aspect-3/4 overflow-hidden mt-8">
                <img
                  src={`${BASE}/products/EL-MWA-004-NBU/1.jpg`}
                  alt="Navy Blue detail"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1.5s]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-30 bg-(--surface-container-low) border-t border-(--outline-variant)">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <span className="text-label-caps text-(--outline) tracking-widest block mb-4">
            THE INNER CIRCLE
          </span>
          <h2 className="font-display text-headline-lg text-(--charcoal-obsidian) mb-4">
            First Access. Limited Runs.
          </h2>
          <p className="text-body-md text-(--on-surface-variant) mb-10">
            Be the first to know when new volumes drop. No spam — just leather, craft,
            and stories worth reading.
          </p>
          <form className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto border border-(--charcoal-obsidian)/20 focus-within:border-(--charcoal-obsidian) transition-colors">
            <input
              type="email"
              placeholder="YOUR EMAIL ADDRESS"
              className="grow border-none bg-transparent text-label-caps text-xs px-6 py-4 outline-none"
              required
            />
            <button
              type="submit"
              className="bg-(--charcoal-obsidian) text-white text-label-caps text-xs px-8 py-4 hover:bg-(--cognac-heritage) transition-colors"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
