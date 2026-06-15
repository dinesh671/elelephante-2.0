import { useEffect } from "react";

const BASE = "https://el-elephant.vercel.app/assests";

export default function About() {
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
    <main className="pt-32">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 mb-30">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1">
            <span className="text-label-caps text-(--cognac-heritage) mb-4 block">
              The Collector's Edition
            </span>
            <h1 className="font-display text-4xl md:text-display-lg mb-6 leading-tight">
              The Art of Selection.
            </h1>
            <p className="text-body-lg text-(--on-surface-variant) max-w-lg mb-8">
              Choosing a leather companion is a ritual of longevity. Discover the
              nuances of our curated materials and find the silhouette that mirrors
              your lifestyle.
            </p>
            <button className="bg-(--charcoal-obsidian) text-(--parchment-white) px-8 py-4 text-label-caps hover:bg-(--cognac-heritage) transition-colors">
              Start Your Journey
            </button>
          </div>
          <div className="order-1 md:order-2 aspect-square relative overflow-hidden">
            <img
              src={`${BASE}/products/EL-MWA-004-GRE/1.jpg`}
              alt="Premium Green Leather Wallet detail"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
            />
            <div className="absolute inset-0 border border-(--outline)/10 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <hr className="border-t border-(--charcoal-obsidian)/10" />
      </div>

      {/* Material Honesty Section */}
      <section className="reveal py-30 bg-(--surface-container-low)">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center mb-20">
            <h2 className="text-headline-lg mb-4">Material Honesty</h2>
            <p className="text-body-md text-(--on-surface-variant) max-w-2xl mx-auto">
              We source exclusively from heritage tanneries. Every hide tells a story
              of the landscape, developing a unique patina that reflects your personal history.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Obsidian */}
            <div className="group">
              <div className="aspect-3/4 bg-(--charcoal-obsidian) mb-6 overflow-hidden relative">
                <img
                  src={`${BASE}/products/EL-MWA-005-BLA/1.jpg`}
                  alt="Charcoal Obsidian leather"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="bg-(--champagne-gold)/20 text-(--champagne-gold) text-[10px] tracking-[0.15em] font-semibold px-2 py-1 mb-2 inline-block">
                    The Classic
                  </span>
                  <h3 className="text-white font-display text-headline-md">Charcoal Obsidian</h3>
                </div>
              </div>
              <p className="text-body-md text-(--on-surface-variant) leading-relaxed">
                Deep, monolithic, and commanding. Our Obsidian leather is treated with
                natural waxes to maintain a matte finish that resists scuffing while
                maintaining a soft, supple hand-feel.
              </p>
            </div>

            {/* Cognac */}
            <div className="group">
              <div className="aspect-3/4 bg-(--cognac-heritage) mb-6 overflow-hidden relative">
                <img
                  src={`${BASE}/products/EL-MWA-001-DBR/1.jpg`}
                  alt="Cognac Heritage leather"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="bg-(--parchment-white)/20 text-(--parchment-white) text-[10px] tracking-[0.15em] font-semibold px-2 py-1 mb-2 inline-block">
                    The Heritage
                  </span>
                  <h3 className="text-white font-display text-headline-md">Cognac Heritage</h3>
                </div>
              </div>
              <p className="text-body-md text-(--on-surface-variant) leading-relaxed">
                A warm, mid-tone brown that captures the light. This leather ages most
                dramatically, darkening at the points of contact and developing a lustrous
                sheen over months of use.
              </p>
            </div>

            {/* Tan */}
            <div className="group">
              <div className="aspect-3/4 bg-(--leather-tan) mb-6 overflow-hidden relative">
                <img
                  src={`${BASE}/products/EL-MWA-003-TAN/1.jpg`}
                  alt="Leather Tan"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="bg-(--charcoal-obsidian)/10 text-(--charcoal-obsidian) text-[10px] tracking-[0.15em] font-semibold px-2 py-1 mb-2 inline-block">
                    The Natural
                  </span>
                  <h3 className="text-(--charcoal-obsidian) font-display text-headline-md">Leather Tan</h3>
                </div>
              </div>
              <p className="text-body-md text-(--on-surface-variant) leading-relaxed">
                The purest expression of the hide. Vegetable-tanned to preserve natural
                grain signatures. Ideal for the minimalist who appreciates the raw,
                organic beauty of traditional craft.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Art of the Carry */}
      <section className="reveal py-30">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <span className="text-label-caps text-(--cognac-heritage) mb-4 block">
                The Philosophy
              </span>
              <h2 className="text-headline-lg mb-8">The Art of the Carry.</h2>
              <div className="space-y-12">
                <div className="border-l-2 border-(--cognac-heritage) pl-6">
                  <h4 className="text-label-caps text-(--charcoal-obsidian) mb-2">
                    01. The Bifold Signature
                  </h4>
                  <p className="text-body-md text-(--on-surface-variant)">
                    For the traditionalist. Designed to hold everything from banknotes to
                    essential cards without compromising on a slim pocket profile.
                  </p>
                </div>
                <div className="border-l-2 border-(--outline-variant) pl-6 hover:border-(--cognac-heritage) transition-colors duration-300">
                  <h4 className="text-label-caps text-(--charcoal-obsidian) mb-2">
                    02. The Slim Card Sleeve
                  </h4>
                  <p className="text-body-md text-(--on-surface-variant)">
                    The ultimate in reductionism. Front-pocket carry for the modern
                    professional who prioritizes accessibility and zero bulk.
                  </p>
                </div>
                <div className="border-l-2 border-(--outline-variant) pl-6 hover:border-(--cognac-heritage) transition-colors duration-300">
                  <h4 className="text-label-caps text-(--charcoal-obsidian) mb-2">
                    03. The Passport Folio
                  </h4>
                  <p className="text-body-md text-(--on-surface-variant)">
                    A travel companion of significant weight. Keeps your vital documents
                    secure and encased in luxury throughout your transit.
                  </p>
                </div>
              </div>
            </div>
            <div className="md:col-span-7">
              <div className="relative group">
                <div className="absolute -top-8 -right-8 w-64 h-64 bg-(--surface-container-highest) -z-10 transition-transform group-hover:translate-x-4 group-hover:-translate-y-4 duration-500" />
                <img
                  src={`${BASE}/products/EL-MWA-005-BLA/3.jpg`}
                  alt="Black minimal wallet showing internal card slots"
                  className="w-full h-auto shadow-sm"
                />
                <div className="absolute bottom-8 right-8">
                  <div className="bg-(--parchment-white) p-6 border border-(--charcoal-obsidian)/5">
                    <span className="text-sku-id block mb-1">EL-MWA-005</span>
                    <span className="text-[10px] tracking-[0.15em] font-semibold text-(--on-surface-variant)">
                      OBSIDIAN COLLECTION
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-30 bg-(--charcoal-obsidian) text-(--parchment-white) text-center">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <h2 className="font-display text-4xl md:text-5xl mb-8">
            Ready to Choose Your Legacy?
          </h2>
          <p className="text-body-lg text-(--surface-variant) max-w-xl mx-auto mb-12">
            Our curators are available for private consultations to help you select
            the perfect piece for your collection.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <a
              href="/shop"
              className="bg-(--champagne-gold) text-(--charcoal-obsidian) px-12 py-5 text-label-caps font-bold hover:bg-(--parchment-white) transition-colors duration-300"
            >
              Shop The Collection
            </a>
            <a
              href="/contact"
              className="border border-(--parchment-white)/30 text-(--parchment-white) px-12 py-5 text-label-caps hover:bg-(--parchment-white)/10 transition-colors duration-300"
            >
              Request Leather Samples
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
