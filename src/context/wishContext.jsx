import { useContext, createContext, useState,useEffect } from "react";

const WishContext = createContext();

export function WishProvider({ children }) {
    // State for the wishlist array
   const [wish, setWish] = useState(() => {
    const savedWish = localStorage.getItem("artisanale_wishlist");
    return savedWish ? JSON.parse(savedWish) : [];
  });

  useEffect(() => {
    localStorage.setItem("artisanale_wishlist", JSON.stringify(wish));
  }, [wish]);
    // State for the notification UI
    const [toast, setToast] = useState({ show: false, message: "", type: "success" });

    // Function to trigger the notification
    const showToast = (message, type = "success") => {
        setToast({ show: true, message, type });
        // Auto-hide after 2 seconds
        setTimeout(() => setToast({ show: false, message: "", type: "" }), 2000);
    };

    const addToWishList = (product) => {
        setWish((prevwish) => {
            const existing = prevwish.find((item) => item.id === product.id);
            
            if (existing) {
                // Remove item and show "Removed" toast
                showToast("Removed from Wishlist", "info");
                return prevwish.filter((item) => item.id !== product.id);
            }
            
            // Add item and show "Added" toast
            showToast("Added to Wishlist", "success");
            return [...prevwish, product];
        });
    };

    const isInWishlist = (id) => wish.some((item) => item.id === id);

    return (
        <WishContext.Provider value={{ wish, addToWishList, isInWishlist }}>
            {children}

            {/* TOAST UI - Minimalist Bottom Pill */}
            {toast.show && (
                <div className="fixed bottom-10 left-1/2 z-[200] -translate-x-1/2 animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <div className="flex items-center gap-3 rounded-full bg-black px-6 py-3 shadow-xl">
                        <div className={`h-1.5 w-1.5 rounded-full ${toast.type === "success" ? "bg-green-500" : "bg-orange-400"}`} />
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                            {toast.message}
                        </p>
                    </div>
                </div>
            )}
        </WishContext.Provider>
    );
}

export const useWish = () => useContext(WishContext);