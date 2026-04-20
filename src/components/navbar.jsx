import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Search, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useWish } from "../context/wishContext";
import SearchOverlay from "./searchOverlay";

export default function Navbar({ products = [] }) {
  const { cart } = useCart();
  const { wish } = useWish();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishCount = wish.length;

  return (
    <>
      <header className="sticky top-0 z-[100] w-full bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
          
          <div className="flex-1">
            <Link to="/" className="text-2xl font-serif font-bold tracking-tight text-slate-900 italic">
              artisanale
            </Link>
          </div>

          <nav className="hidden lg:block">
            <ul className="flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">
              <li><Link to="/explore" className="transition-colors hover:text-black">Explore</Link></li>
              <li><Link to="/explore?sort=Newest" className="hover:text-black transition-colors">New Arrivals</Link></li>
              <li><Link to="/explore?sort=Top+Rated" className="hover:text-black transition-colors">Best Sellers</Link></li>
              <li><Link to="/orders" className="transition-colors hover:text-black">Orders</Link></li>
            </ul>
          </nav>

          <div className="flex flex-1 items-center justify-end gap-2 md:gap-5">
            <button onClick={() => setIsSearchOpen(true)} className="p-2 text-slate-900">
              <Search size={20} strokeWidth={2} />
            </button>
            
            <Link to="/wishlist" className="relative p-2 text-slate-900">
              <Heart size={20} strokeWidth={2} />
              {wishCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white ring-2 ring-white">
                  {wishCount}
                </span>
              )}
            </Link>
            
            <Link to="/cart" className="relative p-2 text-slate-900">
              {/* Animated Wrapper for the Cart Icon */}
              <motion.div
                key={cartCount}
                initial={{ scale: 1 }}
                animate={cartCount > 0 ? { scale: [1, 1.4, 1], rotate: [0, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                <ShoppingBag size={20} strokeWidth={2} />
              </motion.div>
              {cartCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-slate-900 text-[8px] font-bold text-white ring-2 ring-white">
                  {cartCount}
                </span>
              )}  
            </Link>
          </div>
        </div>
      </header>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} products={products} />
    </>
  );
}