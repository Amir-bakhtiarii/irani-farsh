import { Link } from "react-router-dom";
import { FiTrash2, FiPlus, FiMinus } from "react-icons/fi";

const CartItems = ({
  items,
  updateQuantity,
  removeFromCart,
  clearCart,
  formatPrice,
}) => {
  return (
    <div className="lg:col-span-2 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg border p-4 flex items-center justify-between">
        <h3 className="font-bold text-lg text-gray-900">
          محصولات ({items.length} کالا)
        </h3>
        <button
          onClick={clearCart}
          className="text-red-600 hover:text-red-700 font-medium transition cursor-pointer"
        >
          پاک کردن سبد
        </button>
      </div>

      {/* Items */}
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-4 flex flex-col sm:flex-row items-center sm:items-start gap-4"
          >
            {/* Image */}
            <Link to={`/product/${item.id}`} className="flex-shrink-0">
           <img
  src={item.image}
  alt={item.name}
  className="w-36 h-36 sm:w-28 sm:h-28 md:w-32 md:h-32 object-cover rounded-lg"
/>
            </Link>

            {/* Details */}
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <Link
                  to={`/product/${item.id}`}
                  className="font-semibold text-gray-900 hover:text-[#CB1B1B] transition line-clamp-2 text-lg"
                >
                  {item.name}
                </Link>
                <p className="text-[#CB1B1B] font-bold mt-1 text-lg">
                  {formatPrice(item.price)}
                </p>
              </div>

              {/* Quantity + Remove */}
              <div className="flex items-center justify-between mt-4 sm:mt-2">
                {/* Quantity Controls */}
                <div className="flex items-center border rounded-lg overflow-hidden">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                    className="px-3 py-2 transition cursor-pointer"
                  >
                    <FiMinus />
                  </button>
                  <span className="px-4 py-2 border-x text-center min-w-[3rem]">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                    className="px-3 py-2 transition cursor-pointer"
                  >
                    <FiPlus />
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:text-red-700 p-2 transition rounded-full hover:bg-red-50 cursor-pointer"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CartItems;
