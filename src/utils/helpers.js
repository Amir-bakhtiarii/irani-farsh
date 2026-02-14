// Helper functions
export const formatPrice = (price) => price.toLocaleString("fa-IR") + " تومان";

export const filterProducts = (products, query, priceRange) => {
  let filtered = products;

  // Search filter
  if (query.trim()) {
    const searchQuery = query.toLowerCase();
    filtered = filtered.filter(
      (product) =>
        product.name.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery) ||
        product.origin.toLowerCase().includes(searchQuery) ||
        product.material.toLowerCase().includes(searchQuery)
    );
  }

  // Price filter
  if (priceRange !== "all") {
    filtered = filtered.filter((product) => {
      const price = product.priceNumber;
      switch (priceRange) {
        case "low":
          return price < 3000000;
        case "medium":
          return price >= 3000000 && price <= 8000000;
        case "high":
          return price > 8000000;
        default:
          return true;
      }
    });
  }

  return filtered;
};

export const PRICE_RANGES = {
  all: "همه قیمت‌ها",
  low: "زیر ۳ میلیون",
  medium: "۳ تا ۸ میلیون",
  high: "بالای ۸ میلیون",
};

export const SHIPPING_CONFIG = {
  freeShippingThreshold: 5000000,
  standardShippingCost: 200000,
};
