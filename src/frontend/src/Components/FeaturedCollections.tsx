const BASE = "https://el-elephant.vercel.app/assests";

const products = [
  {
    id: 1,
    sku: "EL-MWA-001-DBR",
    name: "Heritage Dark Brown",
    price: 185.0,
    image: `${BASE}/products/EL-MWA-001-DBR/1.jpg`,
  },
  {
    id: 2,
    sku: "EL-MWA-002-BLA",
    name: "Obsidian Noir Edition",
    price: 195.0,
    image: `${BASE}/products/EL-MWA-002-BLA/1.jpg`,
  },
  {
    id: 3,
    sku: "EL-MWA-002-BRO",
    name: "Classic Russet Brown",
    price: 175.0,
    image: `${BASE}/products/EL-MWA-002-BRO/1.jpg`,
  },
  {
    id: 4,
    sku: "EL-MWA-003-TAN",
    name: "Sun-Kissed Tan",
    price: 165.0,
    image: `${BASE}/products/EL-MWA-003-TAN/1.jpg`,
  },
];

export default function FeaturedCollections() {
  return (
    <section className="py-30 bg-(--surface-container-low)" id="collection">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-label-caps text-(--outline) block mb-4">
              THE CURATED EDIT
            </span>
            <h2 className="text-headline-lg text-(--charcoal-obsidian)">
              Featured Collections
            </h2>
          </div>
          <a
            href="/shop"
            className="text-label-caps text-(--cognac-heritage) border-b border-(--cognac-heritage) pb-1 hover:text-(--charcoal-obsidian) hover:border-(--charcoal-obsidian) transition-colors"
          >
            VIEW ALL PRODUCTS
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group product-card-hover bg-(--background) border border-(--outline-variant)/30"
            >
              <div className="aspect-square overflow-hidden bg-(--surface-variant)">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <span className="text-sku-id text-(--outline)">
                  {product.sku}
                </span>
                <h3 className="font-display text-xl mt-2 mb-4">{product.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-body-md font-bold">
                    ${product.price.toFixed(2)}
                  </span>
                  <button className="text-(--outline) group-hover:text-(--cognac-heritage) transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
