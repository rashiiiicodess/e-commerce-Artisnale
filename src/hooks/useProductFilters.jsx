import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const USD_TO_INR = 80;

// Use IDs for logic, Labels for the UI
export const PRICE_RANGES = [
  { id: "under50", label: "Under ₹50", min: 0, max: 50 },
  { id: "50-100", label: "₹50 – ₹100", min: 50.01, max: 100 },
  { id: "100-500", label: "₹100 – ₹500", min: 100.01, max: 500 },
  { id: "over500", label: "₹500+", min: 500.01, max: 999999 },
];

export function useProductFilters(products) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 9;

  // We read the ID from the URL (e.g., ?price=over500)
  const activePriceId = searchParams.get("price") || "All";
  const activeSort = searchParams.get("sort") || "Newest";
  const activeCat = searchParams.get("category") || "All";

  useEffect(() => {
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeSort, activeCat, activePriceId]);

  const filteredProducts = useMemo(() => {
    let result = [...(products || [])];

    // 1. Category Filter
    if (activeCat !== "All") {
      result = result.filter(p => p.category.toLowerCase() === activeCat.toLowerCase());
    }

    // 2. Price Filter (Using the ID to find the math range)
    if (activePriceId !== "All") {
      const range = PRICE_RANGES.find(r => r.id === activePriceId);
      if (range) {
        result = result.filter(p => {
          const priceInRupees = Number(p.price) * USD_TO_INR;
          return priceInRupees >= range.min && priceInRupees <= range.max;
        });
      }
    }

    // 3. Sort Logic
    if (activeSort === "Price: Low → High") {
      result.sort((a, b) => (Number(a.price) * USD_TO_INR) - (Number(b.price) * USD_TO_INR));
    } else if (activeSort === "Price: High → Low") {
      result.sort((a, b) => (Number(b.price) * USD_TO_INR) - (Number(a.price) * USD_TO_INR));
    } else if (activeSort === "Top Rated") {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [products, activeSort, activeCat, activePriceId]);

  const updateParams = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === "All") {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  const totalPages = Math.ceil(filteredProducts.length / itemPerPage);
  const currentItems = filteredProducts.slice((currentPage - 1) * itemPerPage, currentPage * itemPerPage);

  return { 
    currentItems, totalPages, currentPage, setCurrentPage, 
    updateParams, activeSort, activeCat, 
    activePrice: activePriceId, // Returning the ID to the UI
    totalCount: filteredProducts.length 
  };
}