import { Link } from "react-router-dom";
import shopIcon from "../assets/images/shopping.svg";
import signup from "../assets/images/signup.svg";
import loginSmall from "../assets/images/login-small.svg";
import CartBadge from "./CartBadge";

function ActionButtons() {
  const baseClasses =
    "cursor-pointer transform transition duration-300 ease-in-out hover:-translate-y-1";

  return (
    <div className="flex items-center gap-3">
      {/* سبد خرید */}
      <Link to="/shopping" className={`relative ${baseClasses}`}>
        <img src={shopIcon} alt="سبد خرید" className="h-8 md:h-10" />
        <CartBadge />
      </Link>

      {/* ثبت نام (دسکتاپ) */}
      <Link to="/signup" className={`hidden sm:inline-flex ${baseClasses}`}>
        <img src={signup} alt="ثبت نام" className="h-8 md:h-10" />
      </Link>

      {/* ورود (موبایل) */}
      <Link to="/login" className={`inline-flex sm:hidden ${baseClasses}`}>
        <img src={loginSmall} alt="ورود" className="h-8" />
      </Link>
    </div>
  );
}

export default ActionButtons;
