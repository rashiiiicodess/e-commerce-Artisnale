import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Star, ShoppingBag, Heart, Minus, Plus, ChevronRight, 
  Truck, RotateCcw, ShieldCheck, Check, Package, Ruler 
} from "lucide-react";
import ProductList from "../components/productlist";
import { useProductData } from "../hooks/useProductData";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/orderContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { product, related, loading } = useProductData(id);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart } = useCart();
  const { hasPurchased } = useOrders();
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (product) setActiveImage(product.thumbnail);
  }, [product]);

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product, quantity);
    }, 600);
    setTimeout(() => setIsAdding(false), 1500);
  };

  if (loading || !product) {
    return (
      <div className="flex h-screen items-center justify-center text-sm font-medium text-gray-400 tracking-widest uppercase animate-pulse">
        Loading Artisanale Collection...
      </div>
    );
  }

  const currentPriceINR = Math.round(product.price * 80);
  const originalPriceINR = Math.round(currentPriceINR / (1 - product.discountPercentage / 100));

  const formatCurrency = (num) => 
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(num);

  return (
    <div className="mx-auto max-w-7xl px-8 py-10">
      {/* BREADCRUMBS */}
      <nav className="mb-10 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
        <Link to="/" className="hover:text-black transition-colors">Home</Link>
        <ChevronRight size={10} strokeWidth={3} />
        <span className="text-gray-900">{product.title}</span>
      </nav>

      <div className="mb-24 grid items-start gap-16 md:grid-cols-2">
        {/* LEFT: IMAGE GALLERY */}
        <div className="flex flex-col gap-6">
          <div className="flex aspect-square items-center justify-center rounded-[2.5rem] bg-[#f3f4f6] p-12 relative overflow-visible">
            <img src={activeImage} alt={product.title} className="h-full w-full object-contain mix-blend-multiply" />

            <AnimatePresence>
              {isAdding && (
                <motion.img
                  key="fly-item"
                  src={activeImage}
                  initial={{ opacity: 0.8, scale: 0.6, x: 0, y: 0 }}
                  animate={{ 
                    opacity: 0, 
                    scale: 0.05, 
                    x: window.innerWidth > 1024 ? 600 : 200, 
                    y: -window.innerHeight / 1.5,           
                    rotate: 360 
                  }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute w-40 h-40 object-contain z-[200] pointer-events-none mix-blend-multiply"
                />
              )}
            </AnimatePresence>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            {product.images?.map((img, idx) => (
              <button key={idx} onClick={() => setActiveImage(img)} className={`h-20 w-20 flex-shrink-0 rounded-2xl bg-gray-100 p-2 border-2 transition-all ${activeImage === img ? "border-black scale-95" : "border-transparent opacity-60"}`}>
                <img src={img} className="h-full w-full object-contain mix-blend-multiply" alt="thumb" />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: PRODUCT INFO */}
        <div className="flex flex-col pt-4">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">{product.category} · {product.brand || 'Artisanale'}</p>
          <h1 className="mb-4 font-serif text-[42px] leading-[1.1] text-gray-900 italic tracking-tight">{product.title}</h1>

          <div className="mb-8 flex items-center gap-4">
            <div className="flex items-center gap-1.5 rounded bg-yellow-400/10 px-2 py-1">
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-bold text-gray-800">{product.rating}</span>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">{product.reviews?.length} Reviews</span>
          </div>

          <div className="mb-8 text-4xl font-bold text-gray-900">{formatCurrency(currentPriceINR)}</div>

          <p className="mb-8 max-w-lg text-[15px] leading-relaxed text-gray-500">{product.description}</p>

          <div className="flex items-center gap-3 mb-10">
            <div className="flex items-center rounded-full border border-gray-200 bg-white p-1 shadow-sm">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-3 hover:bg-gray-50 rounded-full"><Minus size={14} /></button>
              <span className="w-8 text-center text-sm font-bold">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="p-3 hover:bg-gray-50 rounded-full"><Plus size={14} /></button>
            </div>

            <button 
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex h-[56px] flex-1 items-center justify-center gap-2 rounded-full text-xs font-bold uppercase tracking-widest text-white transition-all shadow-lg
                ${isAdding ? "bg-green-600 shadow-green-100" : "bg-black hover:bg-neutral-800 shadow-black/5"} ${product.stock === 0 ? "bg-gray-400" : ""}`}
            >
              {isAdding ? <Check size={18} /> : <ShoppingBag size={18} />}
              {isAdding ? "Added" : product.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>

          {hasPurchased(product.id) && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 flex items-center gap-3 rounded-2xl bg-slate-900 px-5 py-4 text-white shadow-xl shadow-slate-200"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                <Check size={12} strokeWidth={4} />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest">You ordered this item earlier</span>
            </motion.div>
          )}

          {/* TRUST BADGES */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 pt-8 border-t border-gray-100">
            <div className="flex items-center gap-3">
              <Truck size={18} className="text-gray-400" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase text-gray-400">Delivery</span>
                <span className="text-[11px] font-medium text-gray-700">Fast Shipping</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw size={18} className="text-gray-400" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase text-gray-400">Returns</span>
                <span className="text-[11px] font-medium text-gray-700">30-Day Policy</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck size={18} className="text-gray-400" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase text-gray-400">Security</span>
                <span className="text-[11px] font-medium text-gray-700">Verified Item</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* REVIEWS SECTION */}
      <div className="mb-24 border-t border-gray-100 pt-16">
        <h2 className="mb-10 font-serif text-[32px] text-gray-900 italic">Customer Feedback</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {product.reviews?.map((rev, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl bg-gray-50 p-8 border border-transparent hover:border-gray-200 transition-all hover:bg-white hover:shadow-xl hover:shadow-gray-100"
            >
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, starIdx) => (
                  <Star key={starIdx} size={12} className={starIdx < rev.rating ? "fill-black text-black" : "text-gray-300"} />
                ))}
              </div>
              <p className="mb-6 text-sm italic leading-relaxed text-gray-600">"{rev.comment}"</p>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-900">{rev.reviewerName}</span>
                <span className="text-[10px] text-gray-400">{new Date(rev.date).toLocaleDateString('en-GB')}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="border-t border-gray-100 pt-16">
        <h2 className="mb-10 font-serif text-[32px] text-gray-900 italic">Similar Products</h2>
        <ProductList products={related} />
      </div>
    </div>
  );
}