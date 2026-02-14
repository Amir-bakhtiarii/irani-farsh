import { useState } from "react";
import { useNavigate } from "react-router-dom";
import searchIcon from "../assets/images/search.svg";

function SearchBar({ variant }) {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const inputBaseClasses =
    "placeholder:pr-8 font-normal bg-[#EDEDED] rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-[#CB1B1B] focus:ring-opacity-20";

  const isDesktop = variant === "desktop";

  return (
    <form
      onSubmit={handleSearch}
      className={`relative flex items-center ${
        isDesktop ? "hidden sm:flex ml-auto mr-6" : "w-full"
      }`}
    >
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="جستجو فرش"
        aria-label="جستجو در محصولات"
        className={`${inputBaseClasses} pr-10 ${
          isDesktop
            ? "w-[200px] md:w-[300px] lg:w-[390px] h-10 md:h-12"
            : "w-full h-10"
        }`}
      />
      <button
        type="submit"
        aria-label="جستجو"
        className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer"
      >
        <img
          src={searchIcon}
          alt="Search Icon"
          className="h-4 w-4 md:h-5 md:w-5 pointer-events-none"
        />
      </button>
    </form>
  );
}

export default SearchBar;
