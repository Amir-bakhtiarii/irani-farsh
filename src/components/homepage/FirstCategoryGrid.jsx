import CategoryCard from "./CategoryCard";

import pictures1 from "../../assets/images/pictures1.png";
import pictures2 from "../../assets/images/pictures2.png";
import pictures3 from "../../assets/images/pictures3.png";
import pictures4 from "../../assets/images/pictures4.png";

const categories = [
  {
    id: 1,
    title: "فرش های رنگارنگ",
    linkText: "مشاهده و خرید فرش رنگارنگ",
    image: pictures3,
  },
  {
    id: 2,
    title: "فرش های جدید",
    linkText: "مشاهده و خرید فرش جدید",
    image: pictures4,
  },
  {
    id: 3,
    title: "پادری دستبافت",
    linkText: "مشاهده و خرید پادری",
    image: pictures1,
  },
  {
    id: 4,
    title: "موکت اتاق",
    linkText: "مشاهده و خرید موکت",
    image: pictures2,
  },
];

const FirstCategoryGrid = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {/* بخش بزرگ سمت چپ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:col-span-2">
          {categories.slice(0, 2).map((cat) => (
            <CategoryCard key={cat.id} {...cat} size="large" />
          ))}
        </div>

        {/* بخش کوچک سمت راست */}
        <div className="flex flex-col gap-5">
          {categories.slice(2).map((cat) => (
            <CategoryCard key={cat.id} {...cat} size="small" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FirstCategoryGrid;
