import ProductCard from "./productcard";

export default function HorizontalSection({ title, subtitle, products }) {
  return (
    <section className="px-6 py-10">
      
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-3xl text-gray-900">{title}</h2>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>

        <button className="text-sm font-medium hover:underline">
          View All →
        </button>
      </div>

      {/* Scroll Container */}
      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {products.map((product) => (
          <div key={product.id} className="min-w-[250px]">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}