import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function OrderSuccess() {
  const location = useLocation();
  const orderId = location.state?.orderId || "N/A";

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-[#FAF9F6] px-6 text-center">
      <motion.div 
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-8"
      >
        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </motion.div>

      <h1 className="text-4xl font-serif text-slate-900 mb-4">Order Confirmed!</h1>
      <p className="text-gray-500 max-w-md mb-2">
        Thank you for your purchase. Your order has been placed successfully and will be shipped soon.
      </p>
      <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-10">
        Order ID: <span className="text-slate-900">{orderId}</span>
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/orders" className="px-8 py-4 border border-gray-200 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-gray-50 transition-all">
          View Orders
        </Link>
        <Link to="/" className="px-8 py-4 bg-black text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">
          Continue Shopping →
        </Link>
      </div>
    </div>
  );
}