import { ShoppingBag, Star, Heart, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWish } from "../context/wishContext";

export default function ProductCard({ product }) {
  const discount = Math.round(product.discountPercentage);
  const navigate = useNavigate();
  const{cart,addToCart}=useCart()
  const{wish,addToWishList,isInWishlist}=useWish();
  const isFavorite = isInWishlist(product.id);

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="group relative flex flex-col bg-white cursor-pointer"
    >
      
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#f5f5f5] p-6">
        
        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-black px-2 py-1 text-[10px] font-bold text-white">
            -{discount}%
          </span>
        )}

        {/* Hover Action Buttons */}
        <div className="absolute right-3 top-3 z-10 flex flex-col gap-2 opacity-0 transition-all duration-300 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0">
          
           <button
            onClick={(e) => {
              e.stopPropagation(); 
              addToWishList(product);
            }}
            className={`rounded-full p-2 shadow-sm transition-all duration-300 ${
              isFavorite 
                ? "bg-red-50 text-red-500 hover:bg-red-100" 
                : "bg-white text-gray-600 hover:bg-black hover:text-white"
            }`}
          >
            {/* Conditional Fill: Fills the heart when favorite is true */}
            <Heart 
              size={18} 
              fill={isFavorite ? "currentColor" : "none"} 
              strokeWidth={isFavorite ? 2.5 : 2}
            />
          </button>

          
        </div>

        {/* Image */}
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="mt-4 flex flex-col space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {product.category.replace("-", " ")}
        </p>

        <h2 className="line-clamp-1 text-sm font-semibold text-gray-800">
          {product.title}
        </h2>

        <div className="flex items-center gap-1.5 text-[11px]">
          <div className="flex items-center text-yellow-500">
            <Star size={12} fill="currentColor" />
            <span className="ml-1 font-bold text-gray-700">
              {product.rating}
            </span>
          </div>

          <span className="text-gray-300">|</span>

          <span
            className={`${
              product.stock > 0 ? "text-green-600" : "text-red-500"
            } font-medium uppercase`}
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        <div className="flex items-center justify-between pt-2">
          <p className="text-lg font-bold text-gray-900">
            ₹
            {new Intl.NumberFormat("en-IN").format(
              Math.round(product.price * 80)
            )}
          </p>

          <button
            onClick={(e) => {e.stopPropagation(); addToCart(product,1)}}
            className="rounded-full bg-black p-2 text-white transition-transform active:scale-95 hover:bg-gray-800"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}