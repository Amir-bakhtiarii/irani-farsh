import { createSlice } from "@reduxjs/toolkit";
import { SHIPPING_CONFIG } from "../utils/helpers";

// Helper functions
const loadFromStorage = (key, defaultValue = []) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveToStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const initialState = {
  items: loadFromStorage("cart"),
  favorites: loadFromStorage("favorites"),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      if (!product.inStock) return;

      const existingItem = state.items.find((item) => item.id === product.id);
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          price: product.priceNumber,
          image: product.image,
          quantity,
          inStock: product.inStock,
        });
      }
      saveToStorage("cart", state.items);
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      if (quantity < 1) return;
      const item = state.items.find((item) => item.id === id);
      if (item) {
        item.quantity = quantity;
        saveToStorage("cart", state.items);
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      saveToStorage("cart", state.items);
    },

    clearCart: (state) => {
      state.items = [];
      saveToStorage("cart", state.items);
    },

    toggleFavorite: (state, action) => {
      const productId = action.payload;
      const index = state.favorites.indexOf(productId);
      if (index >= 0) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(productId);
      }
      saveToStorage("favorites", state.favorites);
    },
  },
});

export const selectCartItems = (state) => state.cart.items;
export const selectFavorites = (state) => state.cart.favorites;
export const selectCartStats = (state) => {
  const items = state.cart.items;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const { freeShippingThreshold, standardShippingCost } = SHIPPING_CONFIG;
  const shippingCost =
    totalPrice >= freeShippingThreshold ? 0 : standardShippingCost;

  return {
    totalItems,
    totalPrice,
    shippingCost,
    finalTotal: totalPrice + shippingCost,
    freeShipping: totalPrice >= freeShippingThreshold,
    freeShippingProgress: Math.min(
      (totalPrice / freeShippingThreshold) * 100,
      100
    ),
    remainingForFreeShipping: Math.max(freeShippingThreshold - totalPrice, 0),
  };
};

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  toggleFavorite,
} = cartSlice.actions;

export default cartSlice.reducer;
