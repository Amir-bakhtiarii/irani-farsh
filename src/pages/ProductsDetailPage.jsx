import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { allProducts } from "../constants/products";
import { useCart } from "../hooks/useCart";
import { FiArrowRight } from "react-icons/fi";
import { Toaster } from "react-hot-toast";
import Loader from "../components/Loader";

import ProductGallery from "../components/products-detail/ProductGallery";
import ProductInfo from "../components/products-detail/ProductInfo";
import ProductActions from "../components/products-detail/ProductActions";
import CommentSection from "../components/products-detail/CommentSection";

function ProductsDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleFavorite, isFavorite } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundProduct = allProducts.find((p) => p.id === parseInt(id));
    setProduct(foundProduct);
    setLoading(false);
  }, [id]);

  if (loading) return <Loader />;

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          محصول یافت نشد
        </h2>
        <p className="text-gray-600 mb-6">
          متأسفانه محصول مورد نظر شما یافت نشد.
        </p>
        <Link
          to="/products"
          className="flex items-center gap-2 px-6 py-3 bg-[#CB1B1B] text-white rounded-lg hover:bg-[#9E1515] transition"
        >
          <FiArrowRight />
          بازگشت به محصولات
        </Link>
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-center" />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-[#CB1B1B]">
            خانه
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-[#CB1B1B]">
            محصولات
          </Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#CB1B1B] hover:text-[#9E1515] mb-6 transition"
        >
          <FiArrowRight />
          بازگشت
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-x-6 gap-y-8">
          <ProductGallery product={product} />

          <div className="flex flex-col gap-4">
            <ProductInfo product={product} />
            <div className="lg:mt-0">
              <ProductActions product={product} />
            </div>
          </div>
        </div>
      </div>
      <CommentSection />
    </>
  );
}

export default ProductsDetailPage;
