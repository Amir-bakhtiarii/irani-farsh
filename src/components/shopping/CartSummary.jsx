import { MdOutlineLocalShipping } from "react-icons/md";

const CartSummary = ({ stats, formatPrice }) => {
  const SummaryRow = ({ label, value, valueClass }) => (
    <div className="flex justify-between text-sm">
      <span>{label}</span>
      <span className={valueClass}>{value}</span>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Order Summary */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="font-bold text-lg mb-4">خلاصه سفارش</h3>

        <div className="space-y-3">
          <SummaryRow
            label={`قیمت کالاها (${stats.totalItems} کالا)`}
            value={formatPrice(stats.totalPrice)}
          />
          <SummaryRow
            label="هزینه ارسال"
            value={stats.shippingCost === 0 ? "رایگان" : formatPrice(stats.shippingCost)}
            valueClass={stats.shippingCost === 0 ? "text-green-600 font-medium" : ""}
          />
          <hr className="border-gray-200" />
          <SummaryRow
            label="مجموع"
            value={formatPrice(stats.finalTotal)}
            valueClass="text-[#CB1B1B] font-semibold text-base"
          />
        </div>

        <button className="w-full mt-5 bg-gradient-to-r from-[#CB1B1B] to-[#E53939] text-white py-3 rounded-xl hover:opacity-90 transition font-medium shadow-md">
          ادامه فرآیند خرید
        </button>
      </div>

      {/* Shipping Info */}
      <div className="bg-gray-50 rounded-xl p-5 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <MdOutlineLocalShipping className="text-[#CB1B1B] text-xl" />
          <span className="font-medium">اطلاعات ارسال</span>
        </div>

        {stats.freeShipping ? (
          <p className="text-green-700 text-sm">
            شما از ارسال رایگان بهره‌مند می‌شوید
          </p>
        ) : (
          <div className="space-y-2">
            <p className="text-gray-600 text-sm">
              برای ارسال رایگان {formatPrice(stats.remainingForFreeShipping)} بیشتر خرید کنید
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-[#CB1B1B] to-[#E53939] h-2 rounded-full transition-all duration-300"
                style={{ width: `${stats.freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSummary;
