import React from "react";
import { useForm } from "react-hook-form";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useOrders } from "../context/orderContext";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const {addOrder}=useOrders();
  const navigate = useNavigate();

  // 1. Initialize Hook Form
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm({
    mode: "onBlur"
  });

  // 2. Math Logic
  const subtotal = cart.reduce((acc, item) => acc + (Number(item.price) * 80 * item.quantity), 0);
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  const onOrderSubmit = (data) => {
    alert(`Order placed successfully for ${data.fullName}!`);
    const newOrder={
        id:`Ord-${Math.random().toString(36).substr(2,9)}`,
        date:new Date().toLocaleString(),
        items:[...cart],
        total:total,
        customer:data

    }
    addOrder(newOrder);
    clearCart();
    navigate("/order-success", { state: { orderId: newOrder.id } });
  };

  return (
    <div className="max-w-[1100px] mx-auto px-4 py-10 bg-[#FAF9F6] min-h-screen">
      <nav className="text-[9px] uppercase tracking-[0.2em] text-gray-400 mb-6">
        Home / Cart / <span className="text-black font-bold">Checkout</span>
      </nav>

      <h1 className="text-3xl font-serif mb-8 text-slate-900">Checkout</h1>

      <form onSubmit={handleSubmit(onOrderSubmit)} className="flex flex-col lg:flex-row gap-10">
        
        {/* LEFT COLUMN */}
        <div className="flex-1 space-y-8">
          <section className="bg-white p-7 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-900 mb-6 border-b pb-3">
              Shipping Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* We pass register and errors as props now */}
              <FormInput 
                name="fullName" 
                label="Full Name" 
                placeholder="Rahul Sharma" 
                register={register} 
                errors={errors} 
                required 
              />
              <FormInput 
                name="email" 
                label="Email Address" 
                placeholder="rahul@example.com" 
                type="email" 
                register={register} 
                errors={errors} 
                required 
              />
              <div className="md:col-span-2">
                <FormInput 
                  name="address" 
                  label="Street Address" 
                  placeholder="123, MG Road..." 
                  register={register} 
                  errors={errors} 
                  required 
                />
              </div>
              <FormInput 
                name="city" 
                label="City" 
                placeholder="Mumbai" 
                register={register} 
                errors={errors} 
                required 
              />
              <FormInput 
                name="postalCode" 
                label="Zip Code" 
                placeholder="400001" 
                register={register} 
                errors={errors} 
                required 
              />
            </div>
          </section>

          <section className="bg-white p-7 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-900 mb-4">Items ({cart.length})</h2>
            <div className="divide-y divide-gray-50">
              {cart.map(item => (
                <div key={item.id} className="flex items-center gap-4 py-3">
                  <img src={item.thumbnail} alt={item.title} className="w-12 h-12 object-cover rounded bg-gray-50" />
                  <div className="flex-1">
                    <h4 className="text-[11px] font-bold text-slate-900">{item.title}</h4>
                    <p className="text-[9px] text-gray-400 uppercase">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-xs font-semibold text-slate-900">₹{(item.price * 80 * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN */}
        <aside className="w-full lg:w-[360px]">
          <div className="bg-white p-8 rounded-lg border border-slate-900 border-t-4 shadow-md sticky top-6">
            <h2 className="text-xl font-serif mb-6 text-slate-900 italic">Order Summary</h2>
            
            <div className="space-y-4 text-[13px] border-b border-gray-100 pb-6 text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-slate-900 font-bold">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (GST 18%)</span>
                <span className="text-slate-900 font-bold">₹{gst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600 font-bold text-[9px] uppercase tracking-widest">Free</span>
              </div>
            </div>

            <div className="py-8 flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Grand Total</span>
              <span className="text-2xl font-serif text-slate-900">₹{total.toLocaleString()}</span>
            </div>

            <motion.button 
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={cart.length === 0}
              className="w-full bg-slate-900 text-white py-4 rounded font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-black transition-all disabled:bg-gray-200"
            >
              Complete Order →
            </motion.button>
          </div>
        </aside>
      </form>
    </div>
  );
}

// 3. REUSABLE INPUT (Prop-based)
function FormInput({ name, label, placeholder, type = "text", required = false, register, errors }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-900 ml-0.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input 
        {...register(name, { 
          required: required ? `${label} is required` : false,
          pattern: type === "email" ? { value: /^\S+@\S+$/i, message: "Invalid email" } : null
        })}
        type={type}
        placeholder={placeholder}
        className={`w-full bg-white border ${errors[name] ? 'border-red-500' : 'border-gray-200'} rounded px-4 py-3 text-[12px] text-slate-900 focus:border-slate-900 outline-none transition-all placeholder:text-gray-300`}
      />
      {errors[name] && (
        <p className="text-[8px] text-red-600 font-bold uppercase tracking-widest mt-1 ml-0.5">
          {errors[name]?.message}
        </p>
      )}
    </div>
  );
}