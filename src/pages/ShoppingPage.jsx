import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/helpers";
import EmptyState from "../components/product/EmptyState";
import CartSummary from "../components/shopping/CartSummary";
import CartItems from "../components/shopping/CartItems";
import { BsCart3 } from "react-icons/bs";
import { FiArrowRight } from "react-icons/fi";
import { Toaster } from "react-hot-toast";

function ShoppingPage() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, getCartStats } =
    useCart();
  const stats = getCartStats();

  if (cartItems.length === 0) {
    return (
      <>
        <Toaster position="top-center" />
        <EmptyState
          icon={BsCart3}
          title="سبد خرید شما خالی است"
          description="هنوز محصولی به سبد خرید خود اضافه نکرده‌اید. برای مشاهده محصولات به فروشگاه بروید."
          action={
            <Link
              to="/products"
              className="flex items-center gap-2 px-6 py-3 bg-[#CB1B1B] text-white rounded-lg hover:bg-[#9E1515] transition"
            >
              <FiArrowRight />
              مشاهده محصولات
            </Link>
          }
        />
      </>
    );
  }

  return (
    <>
      <Toaster position="top-center" />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
            سبد خرید شما
          </h1>
          <Link
            to="/products"
            className="flex items-center gap-2 text-[#CB1B1B] hover:text-[#9E1515] transition"
          >
            <FiArrowRight />
            ادامه خرید
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <CartItems
            items={cartItems}
            updateQuantity={updateQuantity}
            removeFromCart={removeFromCart}
            clearCart={clearCart}
            formatPrice={formatPrice}
          />
          <CartSummary stats={stats} formatPrice={formatPrice} />
        </div>
      </div>
    </>
  );
}

export default ShoppingPage;
