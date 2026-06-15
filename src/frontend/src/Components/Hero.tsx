import heroBg from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-(--charcoal-obsidian)">
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Elephant Heritage"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 text-(--parchment-white)">
        <div className="max-w-2xl">
          <span className="text-label-caps text-(--champagne-gold) block mb-6 tracking-[0.3em]">
            ESTABLISHED HERITAGE
          </span>
          <h1 className="text-display-lg mb-8 leading-tight">
            Craftsmanship Without <br className="hidden md:block" /> Compromise.
          </h1>
          <p className="text-body-lg text-(--surface-variant) mb-10 max-w-lg">
            Discover the Art of Handcrafted Genuine Leather. Built for the
            modern visionary who values longevity over trends.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a href="#collection" className="btn btn-primary">
              EXPLORE THE COLLECTION
            </a>
            <a href="#philosophy" className="btn btn-secondary">
              OUR STORY
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50 text-(--parchment-white)">
        <span className="text-[10px] tracking-[0.15em] font-semibold">SCROLL</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
