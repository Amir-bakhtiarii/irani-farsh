import { Link } from "react-router-dom";
import closeIcon from "../assets/images/close.svg";

function NavMenu({ isMenuOpen, onClose }) {
  return (
    <>
      {/* منوی لیست برای دسکتاپ */}
      <nav className="hidden min-[600px]:flex">
        <ul className="flex gap-6 px-6 py-2 text-gray-800 font-medium">
          <li>
            <Link to="/" className="hover:text-[#CB1B1B] transition-colors">
              صفحه اصلی
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className="hover:text-[#CB1B1B] transition-colors"
            >
              محصولات
            </Link>
          </li>
          <li>
            <Link to="/blog" className="hover:text-[#CB1B1B] transition-colors">
              وبلاگ
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:text-[#CB1B1B] transition-colors"
            >
              تماس با ما
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="hover:text-[#CB1B1B] transition-colors"
            >
              درباره ما
            </Link>
          </li>
        </ul>
      </nav>

      {/* منوی بازشونده موبایل */}
      <nav
        className={`max-[600px]:block hidden fixed top-0 right-0 h-full w-64 bg-white/70 backdrop-blur-lg shadow-lg transform transition-all duration-500 ease-in-out z-50 ${
          isMenuOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex justify-end p-4">
          <button onClick={onClose}>
            <img
              src={closeIcon}
              alt="بستن"
              className="h-6 w-6 rounded cursor-pointer"
            />
          </button>
        </div>

        <ul className="flex flex-col gap-4 px-6 py-4 text-gray-800 font-medium">
          <li>
            <Link
              to="/"
              className="hover:text-[#CB1B1B] transition-colors block"
              onClick={onClose}
            >
              صفحه اصلی
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className="hover:text-[#CB1B1B] transition-colors block"
              onClick={onClose}
            >
              محصولات
            </Link>
          </li>
          <li>
            <Link
              to="/blog"
              className="hover:text-[#CB1B1B] transition-colors block"
              onClick={onClose}
            >
              وبلاگ
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:text-[#CB1B1B] transition-colors block"
              onClick={onClose}
            >
              تماس با ما
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="hover:text-[#CB1B1B] transition-colors block"
              onClick={onClose}
            >
              درباره ما
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default NavMenu;
