import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <section className="py-30 border-t border-(--outline-variant)">
      <div className="max-w-4xl mx-auto px-5 text-center">
        <span className="text-label-caps text-(--outline) tracking-widest block mb-4">
          JOIN THE CIRCLE
        </span>
        <h2 className="text-headline-lg text-4xl mb-8">
          Stay Ahead of the Curve
        </h2>
        <p className="text-body-md text-(--on-surface-variant) mb-12 max-w-xl mx-auto">
          Subscribe to receive early access to limited edition releases and stories
          from our workshop.
        </p>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto border border-(--charcoal-obsidian)/20 focus-within:border-(--charcoal-obsidian) transition-colors"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
  );
}
