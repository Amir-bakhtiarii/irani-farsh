import { LuArrowLeft } from "react-icons/lu";
import { Link } from "react-router-dom";

const ViewAllButton = ({
  to = "/products",
  label = "مشاهده همه",
  size = "desktop",
}) => {
  const isDesktop = size === "desktop";
  return (
    <Link to={to}>
      {isDesktop ? (
        <button
          className="hidden sm:flex items-center gap-1 px-3 py-1 border border-[#CB1B1B] text-[#CB1B1B] rounded-lg hover:bg-[#CB1B1B] hover:text-white transition text-sm sm:text-base cursor-pointer"
          aria-label={label}
        >
          {label}
          <LuArrowLeft className="text-sm" />
        </button>
      ) : (
        <div className="min-w-[200px] sm:min-w-[250px] flex-shrink-0 flex flex-col items-center gap-1">
          <div
            className="w-14 h-14 flex items-center justify-center rounded-full bg-[#CB1B1B] text-white shadow-md
              transform transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:scale-105"
            aria-label={label}
          >
            <LuArrowLeft size={20} />
          </div>
          <span className="text-sm text-[#121212] mt-2">{label}</span>
        </div>
      )}
    </Link>
  );
};

export default ViewAllButton;
