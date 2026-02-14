import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  toggleFavorite,
  selectCartItems,
  selectFavorites,
  selectCartStats,
} from "../store/cartSlice";

export const useCart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const favorites = useSelector(selectFavorites);
  const cartStats = useSelector(selectCartStats);

  return {
    // State
    cartItems,
    favorites,

    // Actions
    addToCart: (product, quantity) =>
      dispatch(addToCart({ product, quantity })),
    updateQuantity: (id, quantity) =>
      dispatch(updateQuantity({ id, quantity })),
    removeFromCart: (id) => dispatch(removeFromCart(id)),
    clearCart: () => dispatch(clearCart()),
    toggleFavorite: (productId) => dispatch(toggleFavorite(productId)),

    // Helpers
    getCartStats: () => cartStats,
    isFavorite: (productId) => favorites.includes(productId),
  };
};
