import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, ArrowRight, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  // Price Calculation (Base 80 for INR)
  const subtotal = cart.reduce((acc, item) => acc + (item.price * 80 * item.quantity), 0);
  const navigate=useNavigate();
  const formatCurrency = (num) => 
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(num);

  if (cart.length === 0) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-4 bg-[#f9f9f9]">
        <h2 className="font-serif text-2xl text-gray-900">Your cart is empty</h2>
        <Link to="/" className="text-[11px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-all underline underline-offset-4">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f9f9] pb-20">
      <div className="mx-auto max-w-6xl px-6 py-8">
        
        {/* BREADCRUMBS */}
        <nav className="mb-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight size={10} strokeWidth={3} />
          <span className="text-gray-900">Cart</span>
        </nav>

        {/* HEADER */}
        <div className="mb-8 flex items-end justify-between border-b border-gray-200 pb-6">
          <h1 className="font-serif text-3xl tracking-tight text-gray-900">Shopping Cart</h1>
          <button 
            onClick={clearCart}
            className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors"
          >
            Clear all
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          
          {/* LEFT: CART ITEMS LIST */}
          <div className="lg:col-span-2 space-y-3">
            {cart.map((item) => (
              <div key={item.id} className="group flex items-center gap-5 rounded-2xl bg-white p-4 border border-gray-100 shadow-sm transition-all hover:shadow-md">
                
                {/* 1. LINKED PRODUCT IMAGE */}
                <Link 
                  to={`/product/${item.id}`} 
                  className="h-20 w-20 flex-shrink-0 flex items-center justify-center rounded-xl bg-[#f3f4f6] p-2 overflow-hidden hover:opacity-90 transition-opacity"
                >
                  <img 
                    src={item.thumbnail} 
                    alt={item.title} 
                    className="h-full w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                  />
                </Link>

                {/* INFO CONTAINER */}
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      {/* 2. LINKED PRODUCT TITLE */}
                      <Link 
                        to={`/product/${item.id}`} 
                        className="text-[14px] font-bold text-gray-900 leading-tight hover:text-gray-500 transition-colors"
                      >
                        {item.title}
                      </Link>
                      <p className="mt-0.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                        {item.category}
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    {/* QUANTITY CONTROL */}
                    <div className="flex items-center rounded-full border border-gray-100 bg-gray-50/50 p-0.5">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="rounded-full p-1.5 hover:bg-white text-gray-400 hover:text-black transition-all"
                      >
                        <Minus size={12} strokeWidth={3} />
                      </button>
                      <span className="w-8 text-center text-[12px] font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="rounded-full p-1.5 hover:bg-white text-gray-400 hover:text-black transition-all"
                      >
                        <Plus size={12} strokeWidth={3} />
                      </button>
                    </div>
                    
                    {/* TOTAL PRICE PER LINE ITEM */}
                    <span className="text-[15px] font-bold text-gray-900">
                      {formatCurrency(Math.round(item.price * 80) * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: ORDER SUMMARY */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-[2rem] bg-white p-7 shadow-sm border border-gray-100">
              <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-gray-900">Order Summary</h2>
              
              <div className="space-y-3 border-b border-gray-50 pb-6 text-[13px]">
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-semibold">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Delivery</span>
                  <span className="font-bold text-green-600">Free</span>
                </div>
              </div>

              <div className="mt-6 flex justify-between items-center mb-8">
                <span className="text-[13px] font-bold uppercase tracking-widest text-gray-900">Total</span>
                <span className="text-2xl font-bold text-gray-900 tracking-tighter">{formatCurrency(subtotal)}</span>
              </div>

              <button onClick={()=>navigate(`/checkout`)} className="group relative flex w-full items-center justify-center gap-2 rounded-full bg-black py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-neutral-800 active:scale-[0.98] shadow-xl shadow-black/10">
                Checkout <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </button>
              
              <Link to="/" className="mt-5 block text-center text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400 hover:text-black transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}