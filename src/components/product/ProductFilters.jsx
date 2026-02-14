import { PRICE_RANGES } from "../../utils/helpers";

const ProductFilters = ({
  searchQuery,
  setSearchQuery,
  activeFilter,
  setActiveFilter,
  priceRange,
  setPriceRange,
  totalCount,
  handmadeCount,
  machineCount,
}) => {
  const filterButtons = [
    { key: "all", label: `همه (${totalCount})` },
    { key: "handmade", label: `دست‌بافت (${handmadeCount})` },
    { key: "machine", label: `ماشینی (${machineCount})` },
  ];

  const priceOptions = Object.entries(PRICE_RANGES).map(([value, label]) => ({
    value,
    label,
  }));

  return (
    <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl shadow-md p-6 mb-8 transition-all duration-300 hover:shadow-lg">
      <div className="flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
        {/* دسته‌بندی‌ها */}
        <div className="flex flex-wrap gap-3">
          {filterButtons.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-sm cursor-pointer ${
                activeFilter === key
                  ? "bg-[#CB1B1B] text-white shadow-md scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* فیلتر قیمت */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">قیمت:</span>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="px-4 py-2.5 rounded-xl text-sm bg-gray-50 border border-gray-200 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#CB1B1B]/70 focus:border-transparent transition-all duration-300 cursor-pointer hover:bg-gray-100"
          >
            {priceOptions.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {/* جستجو */}
        <div className="flex-1 max-w-md relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجو در محصولات..."
            className="w-full px-5 py-2.5 rounded-xl text-sm bg-gray-50 border border-gray-200 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#CB1B1B]/70 focus:border-transparent transition-all duration-300 hover:bg-gray-100"
          />
          <span className="absolute left-3 top-2.5 text-gray-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-4 h-4 cursor-pointer"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;
