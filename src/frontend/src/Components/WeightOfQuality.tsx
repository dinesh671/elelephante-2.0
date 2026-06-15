import materialImg from "../assets/material-img.png";

export default function WeightOfQuality() {
  return (
    <section className="py-30 bg-(--background)" id="philosophy">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 relative">
            <div className="aspect-4/5 bg-(--surface-container) overflow-hidden">
              <img
                src={materialImg}
                alt="Leather craftsmanship detail"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 hidden lg:flex w-48 h-48 border border-(--outline-variant) bg-(--background) p-6 flex-col justify-center">
              <span className="text-4xl font-display font-bold text-(--cognac-heritage)">01</span>
              <span className="text-[10px] tracking-[0.15em] font-semibold mt-2 uppercase">
                MATERIAL HONESTY
              </span>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <h2 className="text-headline-lg text-(--charcoal-obsidian) mb-8">
              The Weight of Quality.
            </h2>
            <div className="space-y-6 text-(--on-surface-variant) text-body-md leading-relaxed">
              <p>
                At El Elephante, we believe that luxury is felt before it is seen. It is the
                subtle resistance of top-grain leather, the precision of a hand-stitched
                seam, and the patina that develops only through a lifetime of use.
              </p>
              <p>
                We bypass the ephemeral trends of "fast fashion" to focus on the eternal.
                Every hide is sourced responsibly, ensuring that the legacy of the craft is
                preserved for those who understand that true value is measured in
                decades, not seasons.
              </p>
            </div>
            <div className="mt-12 flex gap-12">
              <div>
                <span className="text-headline-md block">100%</span>
                <span className="text-label-caps text-xs text-(--outline)">GENUINE LEATHER</span>
              </div>
              <div>
                <span className="text-headline-md block">Lifetime</span>
                <span className="text-label-caps text-xs text-(--outline)">WARRANTY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
