import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const categories = [
  { name: "beauty", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300" },
  { name: "fragrances", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300" },
  { name: "furniture", img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=300" },
  { name: "smartphones", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300" },
  { name: "watches", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300" },
  { name: "sunglasses", img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300" },
];

export default function Category() {
  const navigate = useNavigate();
  const radius = 130; 

  return (
    <section className="py-24 bg-[#FAF9F6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-10">
        
        {/* HEADING */}
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400 mb-3"
          >
            Curated Collections
          </motion.h2>
          <h3 className="text-4xl font-serif text-gray-900">Shop by Category</h3>
        </div>

        <div className="relative flex justify-center items-center h-[350px]">
          {categories.map((cat, i) => {
            const angle = (i / categories.length) * Math.PI * 2;
            const xCircle = Math.cos(angle) * radius;
            const yCircle = Math.sin(angle) * radius;
            const xRow = (i - 2.5) * 170;

            return (
              <motion.div
                key={cat.name}
                style={{ position: "absolute" }}
                initial={{ x: xRow, y: 0, opacity: 0 }}
                whileInView={{
                  opacity: 1,
                  x: [xRow, 0, xCircle, xCircle, xRow],
                  y: [0, 0, yCircle, yCircle, 0],
                  rotate: [0, 0, 360, 1080, 0],
                }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 9, 
                  delay: i * 0.1, 
                  times: [0, 0.1, 0.2, 0.8, 1],
                  ease: "easeInOut",
                }}
                onClick={() => navigate(`/explore?category=${cat.name.toLowerCase()}`)}
                className="flex flex-col items-center cursor-pointer group"
              >
                {/* CATEGORY IMAGE */}
                <div className="relative w-28 h-28 rounded-full border border-gray-100 p-1 bg-white transition-all duration-500 group-hover:border-black group-hover:shadow-xl overflow-hidden">
                  <img 
                    src={cat.img} 
                    alt={cat.name} 
                    className="w-full h-full object-cover rounded-full transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* CATEGORY NAME - Animated Opacity */}
                <motion.span 
                  whileInView={{
                    // Opacity: Visible at start, vanishes for the circle phase, reappears at end
                    opacity: [1, 0, 0, 0, 1] 
                  }}
                  transition={{
                    duration: 9,
                    delay: i * 0.1,
                    times: [0, 0.1, 0.2, 0.8, 1],
                  }}
                  className="mt-6 text-[11px] font-bold uppercase tracking-[0.25em] text-gray-900"
                >
                  {cat.name}
                </motion.span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}