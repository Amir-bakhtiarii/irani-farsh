import { Route, Routes } from "react-router-dom";

import HomePage from "../pages/HomePage";
import BlogPage from "../pages/BlogPage";
import AboutPage from "../pages/AboutPage";
import SignUpPage from "../pages/SignUpPage";
import SignInPage from "../pages/SignInPage";
import ContactPage from "../pages/ContactPage";
import ShoppingPage from "../pages/ShoppingPage";
import ProductsDetailPage from "../pages/ProductsDetailPage";
import ProductsPage from "../pages/ProductsPage";
import NotFoundPage from "../pages/404Page";

function Router() {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/product/:id" element={<ProductsDetailPage />} />
      <Route path="/shopping" element={<ShoppingPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default Router;
