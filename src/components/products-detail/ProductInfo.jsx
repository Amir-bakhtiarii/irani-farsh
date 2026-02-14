// ProductInfo.js
import {
  MdOutlineStraighten,
  MdOutlineLocalShipping,
  MdVerified,
  MdLayers,
  MdLocationOn,
  MdCategory,
} from "react-icons/md";

const ProductInfo = ({ product }) => {
  const specs = [
    { label: "ابعاد", value: product.dimensions, icon: <MdOutlineStraighten /> },
    { label: "جنس", value: product.material, icon: <MdLayers /> },
    { label: "محل تولید", value: product.origin, icon: <MdLocationOn /> },
    { label: "دسته‌بندی", value: product.category, icon: <MdCategory /> },
  ];

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Title and Price */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl font-bold text-[#CB1B1B]">{product.price}</span>
          {!product.inStock && (
            <span className="px-2 py-0.5 bg-red-100 text-red-800 text-sm rounded-full">ناموجود</span>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-700 leading-relaxed">{product.description}</p>

      {/* Specs + Shipping */}
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
        {/* Specifications */}
        <div className="grid grid-cols-2 gap-3 flex-1">
          {specs.map(({ label, value, icon }) => (
            <div
              key={label}
              className="flex items-center gap-2 p-2 bg-white rounded-xl shadow hover:shadow-md transition min-w-0"
            >
              <div className="text-[#CB1B1B] text-xl flex-shrink-0">{icon}</div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-800 truncate">{label}</h4>
                <p className="text-gray-600 truncate">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Shipping Info */}
        <div className="flex flex-col gap-3 w-full lg:w-1/2">
          <div className="bg-green-50 border border-green-200 rounded-lg p-2">
            <div className="flex items-center gap-2 mb-1">
              <MdOutlineLocalShipping className="text-green-600 text-lg" />
              <span className="font-medium text-green-800">ارسال رایگان</span>
            </div>
            <p className="text-sm text-green-700">برای خریدهای بالای ۵ میلیون تومان ارسال رایگان</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-2">
            <div className="flex items-center gap-2 mb-1">
              <MdVerified className="text-blue-600 text-lg" />
              <span className="font-medium text-blue-800">ضمانت اصالت</span>
            </div>
            <p className="text-sm text-blue-700">تضمین اصالت و کیفیت محصول</p>
          </div>
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-2">رنگ‌های موجود:</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {product.colors.map((color, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full"
            >
              {color}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
