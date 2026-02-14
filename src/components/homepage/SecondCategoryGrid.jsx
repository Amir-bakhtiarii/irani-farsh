import pictures5 from "../../assets/images/pictures5.png";
import pictures6 from "../../assets/images/pictures6.png";
import pictures1 from "../../assets/images/pictures1.png";

const categories = [
  {
    id: 1,
    title: "فرش مدرن فانتزی",
    linkText: "مشاهده  و خرید فرش مدرن",
    image: pictures5,
  },
  {
    id: 2,
    title: "فرش دستبافت تبریز",
    linkText: "مشاهده  و خرید فرش تبریز",
    image: pictures6,
  },
  {
    id: 3,
    title: "پادری دستبافت",
    linkText: "مشاهده و خرید پادری",
    image: pictures1,
  },
];

const SecondCategoryGrid = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-stretch">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="relative rounded-xl overflow-hidden shadow-lg group cursor-pointer h-32 sm:h-40 md:h-48 lg:h-56"
          >
            <img
              src={cat.image}
              alt={cat.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

            <div className="absolute bottom-3 md:bottom-4 right-3 md:right-4 text-white text-right">
              <h3 className="text-sm sm:text-base md:text-lg font-bold mb-1 sm:mb-2">
                {cat.title}
              </h3>
              <button className="px-2 sm:px-3 md:px-4 py-0.5 sm:py-1 md:py-2 text-xs sm:text-sm border border-white rounded-lg hover:bg-white hover:text-black transition cursor-pointer">
                {cat.linkText}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SecondCategoryGrid;
