import { useState, useEffect, useRef } from "react";

const BASE = "https://el-elephant.vercel.app/assests";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const parallaxRef = useRef<HTMLImageElement>(null);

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

    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrollPosition = window.pageYOffset;
        parallaxRef.current.style.transform = `translateY(${scrollPosition * 0.15}px) scale(1.1)`;
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      (e.target as HTMLFormElement).reset();
    }, 3000);
  };

  return (
    <main className="pt-30">
      {/* Hero Section */}
      <section className="reveal max-w-7xl mx-auto px-5 md:px-8 mb-30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <h1 className="font-display text-display-lg text-(--charcoal-obsidian) mb-8">
              The Craft <br />
              <span className="text-(--cognac-heritage)">Behind</span> The Name.
            </h1>
            <p className="text-body-lg text-(--on-surface-variant) max-w-xl">
              Whether you seek a custom commission or have an enquiry regarding our
              current heritage collection, our studio doors are always open for
              meaningful dialogue.
            </p>
          </div>
          <div className="md:col-span-5 relative">
            <div className="aspect-4/5 bg-(--surface-container) overflow-hidden">
              <img
                src={`${BASE}/products/EL-MWA-004-GRE/1.jpg`}
                alt="Master craftsman's leather studio"
                className="w-full h-full object-cover grayscale-30 hover:grayscale-0 transition-all duration-1000 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Form & Details */}
      <section className="reveal max-w-7xl mx-auto px-5 md:px-8 pb-30 border-t border-(--outline-variant)/30 pt-30">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          {/* Contact Details */}
          <div className="space-y-16">
            <div>
              <h2 className="text-label-caps text-(--cognac-heritage) mb-6">STUDIO LOCATION</h2>
              <p className="font-display text-headline-md text-(--charcoal-obsidian) mb-2">
                77 Nicholas Drive W
              </p>
              <p className="font-display text-headline-md text-(--charcoal-obsidian)">
                Des Plaines, IL 60018
              </p>
            </div>

            <div>
              <h2 className="text-label-caps text-(--cognac-heritage) mb-6">DIRECT ENQUIRIES</h2>
              <div className="space-y-4">
                <a
                  href="mailto:studio@elelephante.com"
                  className="block text-body-lg text-(--charcoal-obsidian) hover:text-(--cognac-heritage) transition-colors"
                >
                  studio@elelephante.com
                </a>
                <a
                  href="tel:+18005550192"
                  className="block text-body-lg text-(--charcoal-obsidian) hover:text-(--cognac-heritage) transition-colors"
                >
                  +1 (800) 555-0192
                </a>
              </div>
            </div>

            <div>
              <h2 className="text-label-caps text-(--cognac-heritage) mb-6">SOCIAL ARCHIVE</h2>
              <div className="flex gap-8">
                <a href="#" className="text-label-caps text-(--on-surface-variant) hover:text-(--charcoal-obsidian) transition-colors">
                  Instagram
                </a>
                <a href="#" className="text-label-caps text-(--on-surface-variant) hover:text-(--charcoal-obsidian) transition-colors">
                  Journal
                </a>
                <a href="#" className="text-label-caps text-(--on-surface-variant) hover:text-(--charcoal-obsidian) transition-colors">
                  Pinterest
                </a>
              </div>
            </div>

            {/* Map / Visual */}
            <div className="w-full aspect-video bg-(--surface-container) border border-(--outline-variant)/20 overflow-hidden group">
              <img
                src={`${BASE}/slider-2.jpg`}
                alt="Studio location"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="bg-white p-8 md:p-12 border border-(--outline-variant)/10 shadow-sm h-fit">
            <h2 className="font-display text-headline-md mb-12">Submit an Enquiry</h2>
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="group">
                <label className="text-label-caps text-(--on-surface-variant) mb-2 block transition-colors group-focus-within:text-(--cognac-heritage)">
                  FULL NAME
                </label>
                <input
                  type="text"
                  placeholder="E.g. Richard Heritage"
                  className="w-full bg-transparent border-0 border-b border-(--outline-variant)/40 py-3 px-0 outline-none focus:border-(--charcoal-obsidian) text-body-md placeholder:text-(--outline-variant)/50 transition-colors"
                  required
                />
              </div>

              <div className="group">
                <label className="text-label-caps text-(--on-surface-variant) mb-2 block transition-colors group-focus-within:text-(--cognac-heritage)">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  placeholder="email@address.com"
                  className="w-full bg-transparent border-0 border-b border-(--outline-variant)/40 py-3 px-0 outline-none focus:border-(--charcoal-obsidian) text-body-md placeholder:text-(--outline-variant)/50 transition-colors"
                  required
                />
              </div>

              <div className="group">
                <label className="text-label-caps text-(--on-surface-variant) mb-2 block transition-colors group-focus-within:text-(--cognac-heritage)">
                  ENQUIRY TYPE
                </label>
                <select className="w-full bg-transparent border-0 border-b border-(--outline-variant)/40 py-3 px-0 outline-none focus:border-(--charcoal-obsidian) text-body-md transition-colors">
                  <option>Product Information</option>
                  <option>Custom Commission</option>
                  <option>Wholesale Enquiry</option>
                  <option>Media &amp; Press</option>
                </select>
              </div>

              <div className="group">
                <label className="text-label-caps text-(--on-surface-variant) mb-2 block transition-colors group-focus-within:text-(--cognac-heritage)">
                  MESSAGE
                </label>
                <textarea
                  placeholder="How may we assist you today?"
                  rows={4}
                  className="w-full bg-transparent border-0 border-b border-(--outline-variant)/40 py-3 px-0 outline-none focus:border-(--charcoal-obsidian) text-body-md resize-none placeholder:text-(--outline-variant)/50 transition-colors"
                  required
                />
              </div>

              <button
                type="submit"
                className={`w-full py-6 text-label-caps flex justify-center items-center gap-3 group/btn transition-all duration-300 ${
                  submitted
                    ? "bg-(--cognac-heritage) text-white"
                    : "bg-(--charcoal-obsidian) text-(--parchment-white) hover:bg-(--cognac-heritage)"
                }`}
              >
                <span>{submitted ? "ENQUIRY SENT ✓" : "SEND ENQUIRY"}</span>
                {!submitted && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="group-hover/btn:translate-x-2 transition-transform"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                )}
              </button>
            </form>
            <p className="mt-8 text-sku-id text-(--on-surface-variant) text-center opacity-60">
              Typical response time is within 24 standard business hours.
            </p>
          </div>
        </div>
      </section>

      {/* Atmospheric Parallax Section */}
      <section className="h-153.5 relative overflow-hidden">
        <div className="absolute inset-0 bg-(--charcoal-obsidian)/40 z-10" />
        <img
          ref={parallaxRef}
          src={`${BASE}/slider02.jpg`}
          alt="Premium leather close-up"
          className="absolute inset-0 w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
          <span className="text-label-caps text-(--champagne-gold) mb-4">
            ESTABLISHED 2024
          </span>
          <h3 className="text-headline-lg text-(--parchment-white) max-w-2xl">
            Crafted to withstand the test of time and trend.
          </h3>
        </div>
      </section>
    </main>
  );
}
