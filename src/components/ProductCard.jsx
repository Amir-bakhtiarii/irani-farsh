import { Link } from "react-router-dom";

const ProductCard = ({ product, variant = "desktop" }) => {
  const isDesktop = variant === "desktop";

  const cardClass = isDesktop
    ? "bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition flex flex-col"
    : "min-w-[220px] max-w-[220px] flex-shrink-0 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition flex flex-col";

  const imageClass = isDesktop
    ? "w-full h-60 lg:h-72 object-cover mt-3"
    : "w-full h-44 object-contain mt-3";

  const containerClass = isDesktop
    ? "p-4 flex flex-col flex-1"
    : "p-3 flex flex-col flex-1";

  const titleClass = isDesktop
    ? "text-base md:text-lg font-semibold text-gray-800"
    : "text-xs sm:text-sm font-semibold text-gray-800 whitespace-normal";

  const priceClass = isDesktop
    ? "text-red-600 font-bold mt-2"
    : "text-red-600 font-bold text-xs mt-1";

  const buttonClass = isDesktop
    ? "w-full py-2 border border-[#CB1B1B] text-[#CB1B1B] rounded-lg hover:bg-[#CB1B1B] hover:text-white transition mt-4 cursor-pointer"
    : "w-full py-1.5 text-sm border border-[#CB1B1B] text-[#CB1B1B] rounded-lg hover:bg-[#CB1B1B] hover:text-white transition mt-2 cursor-pointer";

  return (
    <div className={cardClass}>
      <img src={product.image} alt={product.name} className={imageClass} />
      <div className={containerClass}>
        <h2 className={titleClass}>{product.name}</h2>
        <p className={priceClass}>{product.price}</p>
        <Link to={`/product/${product.id}`} className="mt-auto">
          <button className={buttonClass}>مشاهده و خرید</button>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
