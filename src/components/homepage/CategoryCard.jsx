const CategoryCard = ({ title, linkText, image, size = "large" }) => {
  const heightClass =
    size === "large"
      ? "h-40 sm:h-52 md:h-64 lg:h-[22rem]"
      : "h-32 sm:h-40 md:h-48 lg:h-[10.5rem]";

  const paddingClass =
    size === "large"
      ? "bottom-3 sm:bottom-4 lg:bottom-6 right-3 sm:right-4 lg:right-6"
      : "bottom-3 right-3";

  const titleClass =
    size === "large"
      ? "text-base sm:text-lg lg:text-xl font-bold mb-1 sm:mb-2"
      : "text-sm sm:text-base md:text-lg font-bold mb-1 sm:mb-2";

  const buttonClass =
    "px-2 sm:px-3 lg:px-4 py-1 text-xs sm:text-sm border border-white rounded-lg hover:bg-white hover:text-black transition cursor-pointer";

  return (
    <div
      className={`relative rounded-xl overflow-hidden shadow-lg group cursor-pointer ${heightClass}`}
    >
      <div className="w-full h-full overflow-hidden relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none"></div>
      </div>

      <div className={`absolute ${paddingClass} text-white text-right`}>
        <h3 className={titleClass}>{title}</h3>
        <button className={buttonClass} aria-label={linkText}>
          {linkText}
        </button>
      </div>
    </div>
  );
};

export default CategoryCard;
