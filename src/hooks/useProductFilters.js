import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { handmadeCarpets, machineCarpets } from "../constants/products";
import { filterProducts } from "../utils/helpers";

export const FILTERS = {
  ALL: "all",
  HANDMADE: "handmade",
  MACHINE: "machine",
};

const useProductFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState(FILTERS.ALL);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState("all");

  // بارگذاری query از URL
  useEffect(() => {
    const urlSearch = searchParams.get("search");
    const urlPrice = searchParams.get("price");
    const urlFilter = searchParams.get("filter");

    if (urlSearch) setSearchQuery(urlSearch);
    if (urlPrice) setPriceRange(urlPrice);
    if (urlFilter) setActiveFilter(urlFilter);
  }, [searchParams]);

  // ذخیره کردن فیلترها در URL
  useEffect(() => {
    const params = {};
    if (searchQuery) params.search = searchQuery;
    if (priceRange !== "all") params.price = priceRange;
    if (activeFilter !== FILTERS.ALL) params.filter = activeFilter;

    setSearchParams(params);
  }, [searchQuery, priceRange, activeFilter, setSearchParams]);

  // فیلتر محصولات با useMemo برای بهینه‌سازی
  const filteredProducts = useMemo(
    () => ({
      handmade: filterProducts(handmadeCarpets, searchQuery, priceRange),
      machine: filterProducts(machineCarpets, searchQuery, priceRange),
    }),
    [searchQuery, priceRange]
  );

  const getTotalCount = () =>
    filteredProducts.handmade.length + filteredProducts.machine.length;

  const resetFilters = () => {
    setSearchQuery("");
    setPriceRange("all");
    setActiveFilter(FILTERS.ALL);
    setSearchParams({});
  };

  return {
    filteredProducts,
    activeFilter,
    setActiveFilter,
    searchQuery,
    setSearchQuery,
    priceRange,
    setPriceRange,
    getTotalCount,
    resetFilters,
    FILTERS,
  };
};

export default useProductFilters;
