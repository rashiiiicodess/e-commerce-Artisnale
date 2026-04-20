import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Hero() {
  const images = [
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1647412983566-1957e341807c?q=80&w=1171&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1647412981062-7f7c25e32e62?q=80&w=1025&auto=format&fit=crop",
    "https://plus.unsplash.com/premium_photo-1731170993322-11cfe3b57cd2?q=80&w=1234&auto=format&fit=crop"
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000); // 9000 was a bit slow, 5000 feels more "e-commerce"
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative h-[85vh] w-full overflow-hidden bg-white">
      {/* SLIDESHOW BACKGROUND */}
      <div className="absolute inset-0 z-0">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
              index === currentImage ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/20 to-transparent" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-10">
        <div className="max-w-2xl">
          <h1 className="text-[80px] font-bold leading-[0.9] tracking-tighter text-gray-900 md:text-[100px]" style={{ fontFamily: 'serif' }}>
            artisanale
          </h1>
          <p className="mt-6 max-w-md text-[15px] font-medium leading-relaxed text-gray-600">
            Your destination for world-class brands and everyday essentials. 
            Discover a meticulously curated collection of premium products.
          </p>
          <div className="mt-10 flex items-center gap-8">
            <Link to="/explore" className="group flex items-center gap-3 rounded-full bg-black px-10 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-neutral-800 shadow-xl shadow-black/20">
              Explore All <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/best-sellers" className="group relative text-[10px] font-bold uppercase tracking-[0.2em] text-gray-900">
              Best Sellers
              <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-black transition-all group-hover:w-full"></span>
            </Link>
          </div>
        </div>
      </div>

      {/* SALE BADGE */}
      <div className="absolute bottom-10 right-10 hidden flex-col items-end md:flex z-20">
        <div className="rounded-xl bg-white/40 backdrop-blur-md p-4 border border-white/50 shadow-sm text-right">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Summer Sale</span>
          <span className="block text-2xl font-black text-red-600">UP TO 40% OFF</span>
        </div>
      </div>
    </div>
  );
}