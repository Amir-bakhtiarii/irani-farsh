// MachineCarpets.jsx
import ProductCard from "./ProductCard";
import { machineCarpets } from "../../constants/products";
import ViewAllButton from "./ViewAllButton";

const MachineCarpets = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8 px-2 sm:px-0">
        <h2 className="text-lg sm:text-2xl font-bold text-[#121212]">
          فرش‌های ماشینی
        </h2>
        <ViewAllButton size="desktop" />
      </div>

      {/* دسکتاپ و تبلت: گرید */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {machineCarpets.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>

      <div className="sm:hidden relative overflow-x-auto">
        <div className="absolute left-0 top-0 h-full w-6 bg-gradient-to-r from-white pointer-events-none"></div>
        <div className="absolute right-0 top-0 h-full w-6 bg-gradient-to-l from-white pointer-events-none"></div>

        <div className="flex gap-6 items-center px-2">
          {machineCarpets.map((item) => (
            <div
              key={item.id}
              className="min-w-[200px] sm:min-w-[250px] flex-shrink-0"
            >
              <ProductCard item={item} />
            </div>
          ))}

          <ViewAllButton size="mobile" />
        </div>
      </div>
    </section>
  );
};

export default MachineCarpets;
