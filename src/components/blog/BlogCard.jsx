import { memo, useCallback } from "react";

const BlogCard = memo(({ id, title, description, date, image, onReadMore }) => {
  const handleReadMore = useCallback(() => {
    if (onReadMore) onReadMore(id);
  }, [id, onReadMore]);

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group cursor-pointer">
      <div className="h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>
        <div className="flex justify-between items-centr text-sm text-gray-500">
          <time className="font-medium">{date}</time>
          <button
            onClick={handleReadMore}
            className="text-[#CB1B1B] font-medium hover:text-red-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#CB1B1B] focus:ring-opacity-50 rounded px-2 py-1 cursor-pointer"
          >
            ادامه مطلب
          </button>
        </div>
      </div>
    </article>
  );
});

BlogCard.displayName = "BlogCard";
export default BlogCard;
