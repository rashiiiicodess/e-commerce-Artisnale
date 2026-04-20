import React from "react";
import { useOrders } from "../context/orderContext";
import { Link } from "react-router-dom";

export default function Orders() {
  const { order } = useOrders();

  return (
    <div className="max-w-[900px] mx-auto px-4 py-12 bg-[#FAF9F6] min-h-screen">
      <h1 className="text-3xl font-serif text-slate-900 mb-8 italic">Your Orders</h1>

      {order.length === 0 ? (
        <div className="bg-white p-16 rounded-xl border border-gray-100 text-center shadow-sm">
          <p className="text-gray-400 font-serif italic mb-6">You haven't placed any orders yet.</p>
          <Link to="/" className="text-[10px] font-bold uppercase tracking-widest bg-black text-white px-8 py-4 rounded-full">
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {order.map((group) => (
            <div key={group.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              
              {/* TOP BAR: Meta Data */}
              <div className="p-6 border-b border-gray-50 flex flex-wrap justify-between items-center gap-4">
                <div>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">
                    Order ID: {group.id}
                  </p>
                  <p className="text-xs font-bold text-slate-800">{group.date}</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <span className="bg-green-50 text-green-700 text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-green-100">
                    Confirmed
                  </span>
                  <span className="text-lg font-serif text-slate-900">
                    ₹{group.total.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* MIDDLE: Items List (Image + Name) */}
              <div className="p-6 space-y-4">
                {group.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="relative">
                      <img 
                        src={item.thumbnail} 
                        alt={item.title} 
                        className="w-14 h-14 object-cover rounded-lg border border-gray-100 bg-gray-50" 
                      />
                      {item.quantity > 1 && (
                        <span className="absolute -top-1 -right-1 bg-black text-white text-[8px] w-4 h-4 flex items-center justify-center rounded-full">
                          {item.quantity}
                        </span>
                      )}
                    </div>
                    <div>
                      <h4 className="text-[12px] font-bold text-slate-900 leading-tight">
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-gray-400 uppercase tracking-tighter mt-0.5">
                        Qty: {item.quantity} • Unit Price: ₹{(item.price * 80).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* BOTTOM BAR: Customer Info */}
              <div className="bg-gray-50/50 p-4 px-6 flex justify-between items-center border-t border-gray-100">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  {group.items.length} {group.items.length === 1 ? 'Item' : 'Items'} Total
                </p>
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-900 uppercase">
                    {group.customer.fullName}
                  </p>
                  <p className="text-[10px] text-gray-400">
                    {group.customer.email}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}