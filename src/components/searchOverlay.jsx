import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function SearchOverlay({ isOpen, onClose, products }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Filter products based on search query
  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
    } else {
      const filtered = products.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered.slice(0, 6)); // Limit to top 6 results for UI cleanliness
    }
  }, [query, products]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-white/80 backdrop-blur-md flex flex-col items-center pt-24 px-6"
        >
          {/* Close Area */}
          <div className="absolute inset-0 -z-10" onClick={onClose} />

          <div className="w-full max-w-[700px] relative">
            {/* Search Input Box */}
            <div className="relative border-b-2 border-slate-900 pb-4 mb-8 flex items-center gap-4">
              <span className="text-xl text-slate-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                autoFocus
                type="text"
                placeholder="Search products..."
                className="w-full bg-transparent text-3xl font-serif outline-none text-slate-900 placeholder:text-gray-300"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button onClick={onClose} className="text-gray-400 hover:text-black transition-colors text-2xl">
                ✕
              </button>
            </div>

            {/* Results List */}
            <div className="space-y-2">
              {results.map((product) => (
                <Link
                  to={`/product/${product.id}`}
                  key={product.id}
                  onClick={onClose}
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-100/50 group transition-all"
                >
                  <div className="flex items-center gap-6">
                    <img 
                      src={product.thumbnail} 
                      className="w-12 h-12 object-cover rounded bg-gray-50" 
                      alt="" 
                    />
                    <div>
                      <h4 className="text-[13px] font-bold text-slate-900">{product.title}</h4>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest">{product.category}</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-slate-900">
                    ${product.price}
                  </span>
                </Link>
              ))}

              {query && results.length === 0 && (
                <p className="text-center text-gray-400 font-serif italic pt-10">
                  No products found for "{query}"
                </p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}