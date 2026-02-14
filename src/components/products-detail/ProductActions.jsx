import { useState } from "react";
import { FiHeart, FiShare2 } from "react-icons/fi";
import { BsCart3 } from "react-icons/bs";
import { RiDeleteBin6Line } from "react-icons/ri";
import toast from "react-hot-toast";
import { useCart } from "../../hooks/useCart";

const ProductActions = ({ product }) => {
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const { addToCart, toggleFavorite, isFavorite, updateQuantity, removeFromCart } = useCart();

  const handleAddToCart = () => {
    if (!product.inStock) {
      toast.error("این محصول موجود نیست ❌");
      return;
    }
    addToCart(product, 1);
    setAdded(true);
    toast.success(`${product.name} به سبد خرید اضافه شد`);
  };

  const handleIncrease = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    updateQuantity(product.id, newQuantity);
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      updateQuantity(product.id, newQuantity);
    }
  };

  const handleRemove = () => {
    removeFromCart(product.id);
    setQuantity(1);
    setAdded(false);
    toast.success(`${product.name} از سبد خرید حذف شد`);
  };

  const handleToggleFavorite = () => {
    toggleFavorite(product.id);
    toast.success(isFavorite(product.id) ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: product.name, text: product.description, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("لینک محصول کپی شد 📋");
    }
  };

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {!added ? (
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 cursor-pointer ${
            product.inStock
              ? "bg-[#CB1B1B] text-white hover:bg-[#9E1515] shadow-md"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          <BsCart3 size={18} />
          افزودن به سبد خرید
        </button>
      ) : (
        <div className="flex items-center gap-2 bg-white rounded-full shadow-md px-2 py-1 border border-gray-200">
          {quantity > 1 ? (
            <button
              onClick={handleDecrease}
              className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition cursor-pointer"
            >
              -
            </button>
          ) : (
            <button
              onClick={handleRemove}
              className="text-red-500 hover:text-red-600 p-1 transition cursor-pointer"
            >
              <RiDeleteBin6Line size={18} />
            </button>
          )}

          <span className="px-3 text-sm font-medium">{quantity}</span>

          <button
            onClick={handleIncrease}
            className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition cursor-pointer"
          >
            +
          </button>
        </div>
      )}

      {/* علاقه مندی */}
      <button
        onClick={handleToggleFavorite}
        className={`p-2 border rounded-full transition-all hover:bg-red-50 cursor-pointer ${
          isFavorite(product.id)
            ? "bg-red-50 border-red-200 text-red-600"
            : "border-gray-300 text-gray-600 hover:border-red-200"
        }`}
      >
        <FiHeart size={18} />
      </button>

      {/* اشتراک گذاری */}
      <button
        className="p-2 border border-gray-300 text-gray-600 rounded-full hover:bg-gray-50 transition-all cursor-pointer"
        onClick={handleShare}
      >
        <FiShare2 size={18} />
      </button>
    </div>
  );
};

export default ProductActions;
