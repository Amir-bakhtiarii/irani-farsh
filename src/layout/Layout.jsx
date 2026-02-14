import { useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

function Layout({ children }) {
  const location = useLocation();
  const noLayoutRoutes = ["/signin", "/signup"]; // مسیرهایی که هدر/فوتر نمی‌خوان

  const hideLayout = noLayoutRoutes.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {!hideLayout && <Header />}
      <main className="flex-grow py-6">{children}</main>
      {!hideLayout && <Footer />}
    </div>
  );
}

export default Layout;
