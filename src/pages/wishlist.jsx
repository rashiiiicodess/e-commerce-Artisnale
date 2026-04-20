import { useWish } from "../context/wishContext";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag, ChevronRight } from "lucide-react";

export default function Wishlist() {
  const { wish, addToWishList } = useWish();
  const { addToCart } = useCart();

  // Helper for Indian Rupee Formatting
  const formatINR = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Math.round(price * 80));
  };

  if (wish.length === 0) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-4 bg-[#f9f9f9]">
        <h2 className="font-serif text-2xl text-gray-900">Your wishlist is empty</h2>
        <Link to="/" className="text-[11px] font-bold uppercase tracking-widest text-gray-400 hover:text-black underline underline-offset-4">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f9f9] pb-20">
      <div className="mx-auto max-w-7xl px-6 py-8">
        
        {/* BREADCRUMBS */}
        <nav className="mb-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight size={10} strokeWidth={3} />
          <span className="text-gray-900">Wishlist</span>
        </nav>

        {/* HEADER */}
        <div className="mb-10">
          <h1 className="font-serif text-4xl tracking-tight text-gray-900">Wishlist</h1>
          <p className="mt-2 text-[13px] font-medium text-gray-500">{wish.length} saved items</p>
        </div>

        {/* WISHLIST GRID */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {wish.map((product) => (
            <div key={product.id} className="group flex flex-col gap-3">
              
              {/* IMAGE BOX - Matches your screenshot's rounded style */}
              <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-white p-8 shadow-sm border border-gray-100/50">
                
                {/* Remove from Wishlist Button */}
                <button 
                  onClick={() => addToWishList(product)}
                  className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 text-gray-400 shadow-sm hover:text-red-500 transition-colors border border-gray-50"
                >
                  <Trash2 size={16} />
                </button>

                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </Link>
              </div>

              {/* PRODUCT INFO */}
              <div className="px-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  {product.category}
                </p>
                
                <Link to={`/product/${product.id}`}>
                  <h3 className="mt-1 text-[14px] font-bold text-gray-900 hover:text-gray-600 transition-colors line-clamp-1">
                    {product.title}
                  </h3>
                </Link>

                <div className="mt-4 flex items-center justify-between">
                  {/* PRICE IN RUPEES */}
                  <span className="text-[16px] font-black text-gray-900">
                    {formatINR(product.price)}
                  </span>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => addToCart(product, 1)}
                    className="rounded-full bg-black p-2.5 text-white shadow-lg shadow-black/10 hover:bg-neutral-800 active:scale-95 transition-all"
                  >
                    <ShoppingBag size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}