import elephantImg from "../assets/elephant.png";

export default function Heritage() {
  return (
    <section className="py-30 bg-(--parchment-white)">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-4 bg-(--charcoal-obsidian) p-12 text-(--parchment-white) flex flex-col justify-between min-h-100">
            <div>
              <span className="text-label-caps text-xs text-(--champagne-gold) tracking-widest">
                THE ELEPHANT HERITAGE
              </span>
              <h2 className="font-display text-4xl mt-6 leading-tight font-bold">
                Built for the Long Walk.
              </h2>
            </div>
            <p className="text-body-md text-(--surface-variant) mt-12 opacity-80">
              Like the great migration, our products are built for the journey.
              We use traditional tanning methods that have been passed down
              through generations.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative group overflow-hidden min-h-75">
              <img
                src={elephantImg}
                alt="Elephant skin texture"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 p-8 flex items-end">
                <h3 className="text-white font-display text-2xl font-semibold">
                  Texture &amp; Resilience
                </h3>
              </div>
            </div>

            <div className="border border-(--outline-variant) p-8 flex flex-col justify-center">
              <div className="mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-(--cognac-heritage)">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <h3 className="font-display text-2xl mb-4 text-(--charcoal-obsidian) font-semibold">
                Artisanal Integrity
              </h3>
              <p className="text-body-md text-(--on-surface-variant)">
                Every piece is individually inspected. No mass production, no shortcuts. Just
                pure, unadulterated craftsmanship that stands the test of time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
