import { Link } from "react-router-dom";

const ProductCard = ({ item }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition flex flex-col mx-auto w-[260px] h-[428px]">
    <img
      src={item.image}
      alt={item.name}
      className="w-full h-64 object-cover object-center rounded-t-xl mt-1"
    />
    <div className="p-4 flex flex-col flex-1">
      <h3 className="text-md font-semibold text-[#121212] mb-4 line-clamp-2">
        {item.name}
      </h3>
      <div className="mt-auto">
        <p className="text-gray-600 mb-2">{item.price}</p>
        <Link to="/product/:id">
          <button className="w-full py-2 border border-[#CB1B1B] text-[#CB1B1B] rounded-lg hover:bg-[#CB1B1B] hover:text-white transition cursor-pointer">
            مشاهده و خرید
          </button>
        </Link>
      </div>
    </div>
  </div>
);

export default ProductCard;
