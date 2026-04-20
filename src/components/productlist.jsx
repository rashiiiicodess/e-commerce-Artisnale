import ProductCard from "./productcard";
export default function ProductList({ products }) {
  return (
     <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((item) => (
        
         <ProductCard key={item.id} product={item} />
      ))}
    </div>
  );
}