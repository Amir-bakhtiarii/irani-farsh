import ProductCard from "../ProductCard";

const ProductGrid = ({ products, title, variant = "desktop" }) => {
  if (products.length === 0) return null;

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg sm:text-2xl font-bold text-[#121212]">
          {title} ({products.length})
        </h2>
      </div>

      {/* Desktop Grid */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} variant="desktop" />
        ))}
      </div>

      {/* Mobile Horizontal Scroll */}
      <div className="sm:hidden overflow-x-auto scrollbar-hide">
        <div className="flex gap-6 items-stretch">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} variant="mobile" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;
