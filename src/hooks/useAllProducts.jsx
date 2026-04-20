// src/hooks/useAllProducts.js
import { useState, useEffect } from "react";

export function useAllProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("https://dummyjson.com/products?limit=30") // Fetch a good amount for the homepage
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching all products:", err);
        setLoading(false);
      });
  }, []);

  return { products, loading };
}