import { createContext,useContext,useState,useEffect } from "react";

const CartContext=createContext();
export function CartProvider({children})
{
    const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("artisanale_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 2. Sync with LocalStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("artisanale_cart", JSON.stringify(cart));
  }, [cart]);
     const [toast, setToast] = useState({ show: false, message: "" });
    const addToCart=(product,quantity)=>{
        setCart((prevCart)=>{
            const existing=prevCart.find((item)=>item.id==product.id)
            if(existing)
            {
                return prevCart.map((item)=>item.id==product.id?{...item,quantity:item.quantity+quantity}:item)
            }
            return [...prevCart,{...product,quantity}]
        });
      setToast({ show: true, message: "Added to cart" });

    // 3. Auto-hide the toast after 3 seconds
    setTimeout(() => {
      setToast({ show: false, message: "" });
    }, 3000)  
    }
    const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // 3. UPDATE QUANTITY (for the +/- buttons on Cart page)
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return; // Prevent 0 or negative quantities
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // 4. CLEAR CART
  const clearCart = () => {
    setCart([]);
  };
    
  
    return(
        <CartContext.Provider value={{cart,addToCart,clearCart,updateQuantity,removeFromCart}}>
            {children}
            {/* 4. THE NOTIFICATION UI (Matches your screenshot) */}
      {toast.show && (
        <div className="fixed bottom-10 right-10 z-[999] animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 px-6 py-4 shadow-xl shadow-green-900/5">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500 text-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm font-bold tracking-tight text-green-800">
              {toast.message}
            </span>
          </div>
        </div>
      )}
        </CartContext.Provider>
    )
}
export const useCart=()=>useContext(CartContext);