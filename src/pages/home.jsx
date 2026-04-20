import Hero from "../components/Hero";
import HorizontalSection from "../components/HorizontalSection";
import { useAllProducts } from "../hooks/useAllProducts"; 
import Category from "../components/category";
export default function Home() {
  const { products, loading } = useAllProducts();

  if (loading) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-white">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-100 border-t-black"></div>
        <p className="mt-4 font-serif text-xl tracking-widest text-gray-400">artisanale</p>
      </div>
    );
  }

  // FILTER LOGIC: Get only products with rating >= 4.5
  const topRatedProducts = products?.filter(product => product.rating >= 4.5) || [];

  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Category/>
      
      <div className="py-10 space-y-20">
        {/* SECTION 1: NEW ARRIVALS */}
        <HorizontalSection
          title="New Arrivals"
          subtitle="Fresh additions to our collection"
          products={products.slice(0, 10)}
        />

        {/* SECTION 2: TOP RATED (Filtered) */}
        {topRatedProducts.length > 0 && (
          <HorizontalSection
            title="Top Rated"
            subtitle="Highest rated by our global community"
            products={topRatedProducts.slice(0, 10)} // Show up to 10 top-rated items
          />
        )}

        {/* SECTION 3: BEST SELLERS */}
        <HorizontalSection
          title="Best Sellers"
          subtitle="Most loved by our community"
          products={products.slice(10, 20)}
        />
      </div>
    </main>
  );
}