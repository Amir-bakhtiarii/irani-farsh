import { useCart } from "../hooks/useCart";

function CartBadge() {
  const { getCartStats } = useCart();
  const stats = getCartStats();

  if (stats.totalItems === 0) {
    return null;
  }

  return (
    <span className="absolute -top-2 -right-2 bg-[#CB1B1B] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
      {stats.totalItems > 99 ? "99+" : stats.totalItems}
    </span>
  );
}

export default CartBadge;
