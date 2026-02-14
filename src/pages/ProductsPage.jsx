import { BsSearch } from "react-icons/bs";
import useProductFilters from "../hooks/useProductFilters";
import EmptyState from "../components/product/EmptyState";
import ProductGrid from "../components/product/ProductGrid";
import ProductFilters from "../components/product/ProductFilters";

function ProductsPage() {
  const {
    filteredProducts,
    activeFilter,
    setActiveFilter,
    searchQuery,
    setSearchQuery,
    priceRange,
    setPriceRange,
    getTotalCount,
    resetFilters,
    FILTERS,
  } = useProductFilters();

  const totalCount = getTotalCount();

  const categories = [
    {
      key: FILTERS.HANDMADE,
      title: "فرش‌های دستبافت",
      products: filteredProducts.handmade,
    },
    {
      key: FILTERS.MACHINE,
      title: "فرش‌های ماشینی",
      products: filteredProducts.machine,
    },
  ];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-2xl font-extrabold text-gray-900 -mt-4 mb-4">
            همه محصولات <span className="text-[#CB1B1B]">ایرانی فرش</span>
          </h1>
          {searchQuery && (
            <p className="text-gray-600">
              نتایج جستجو برای:{" "}
              <span className="font-semibold">"{searchQuery}"</span> (
              {totalCount} محصول)
            </p>
          )}
        </div>

        {/* Filters */}
        <ProductFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          totalCount={totalCount}
          handmadeCount={filteredProducts.handmade.length}
          machineCount={filteredProducts.machine.length}
          onResetFilters={resetFilters}
        />

        {/* Products */}
        {totalCount === 0 ? (
          <EmptyState
            icon={BsSearch}
            title="محصولی یافت نشد"
            description="متأسفانه محصولی با این مشخصات یافت نشد. لطفاً فیلترها را تغییر دهید."
            action={
              <button
                onClick={resetFilters}
                className="px-6 py-2 bg-[#CB1B1B] text-white rounded-lg hover:bg-[#9E1515] transition"
              >
                پاک کردن فیلترها
              </button>
            }
          />
        ) : (
          <>
            {categories.map(
              (cat) =>
                (activeFilter === FILTERS.ALL || activeFilter === cat.key) &&
                cat.products.length > 0 && (
                  <ProductGrid
                    key={cat.key}
                    products={cat.products}
                    title={cat.title}
                  />
                )
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default ProductsPage;
