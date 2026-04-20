import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "../components/productcard";
import { useProductFilters, PRICE_RANGES } from "../hooks/useProductFilters";

const CATEGORIES = ["All", "Beauty", "Fragrances", "Furniture", "Groceries", "Home-Decoration", "Kitchen-Accessories", "Laptops", "Mens-Shirts", "Mens-Shoes"];

export default function Explore({ products }) {
  const { 
    currentItems, totalPages, currentPage, setCurrentPage, 
    updateParams, activeSort, activeCat, activePrice, totalCount 
  } = useProductFilters(products);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12 bg-white min-h-screen">
      <div className="mb-10 flex justify-between items-end border-b border-gray-100 pb-6">
        <div>
          <h1 className="text-4xl font-serif text-gray-900 mb-2 tracking-tight">Shop All</h1>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{totalCount} Results found</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-16">
        <aside className="w-full lg:w-56 space-y-12">
          {/* Sort Section */}
          <FilterSection title="Sort By">
            {["Newest", "Price: Low → High", "Price: High → Low", "Top Rated"].map(opt => (
              <FilterBtn key={opt} label={opt} active={activeSort === opt} onClick={() => updateParams("sort", opt)} />
            ))}
          </FilterSection>

          {/* Category Section */}
          <FilterSection title="Category">
            {CATEGORIES.map(cat => (
              <FilterBtn key={cat} label={cat} active={activeCat === cat} onClick={() => updateParams("category", cat)} />
            ))}
          </FilterSection>

          {/* Price Section - Clicking now sends the ID */}
          <FilterSection title="Price">
            <FilterBtn label="All" active={activePrice === "All"} onClick={() => updateParams("price", "All")} />
            {PRICE_RANGES.map(range => (
              <FilterBtn 
                key={range.id} 
                label={range.label} 
                active={activePrice === range.id} 
                onClick={() => updateParams("price", range.id)} 
              />
            ))}
          </FilterSection>
        </aside>

        <main className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
            <AnimatePresence mode="popLayout">
              {currentItems.map(item => (
                <motion.div key={item.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ProductCard product={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {totalPages > 1 && (
            <div className="mt-24 pt-8 border-t border-gray-100 flex justify-center items-center gap-4">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-full text-[11px] font-bold transition-all ${
                    currentPage === i + 1 ? "bg-black text-white" : "text-gray-400 hover:text-black"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// Minimalist UI Helpers
const FilterSection = ({ title, children }) => (
  <div className="space-y-4">
    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300">{title}</h3>
    <div className="flex flex-wrap gap-2">{children}</div>
  </div>
);

const FilterBtn = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-[10px] font-bold border transition-all ${
      active ? "bg-black text-white border-black shadow-md" : "bg-white text-gray-500 border-gray-100 hover:border-black hover:text-black"
    }`}
  >
    {label}
  </button>
);