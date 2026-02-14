import { useCallback } from "react";
import BlogCard from "./BlogCard";
import blogPosts from "../../constants/blogPosts";
import EmptyState from "../product/EmptyState";

const BlogGrid = ({ onReadMore, onLoadMore, isLoading = false }) => {
  const handleReadMore = useCallback(
    (postId) => {
      if (onReadMore) onReadMore(postId);
    },
    [onReadMore]
  );

  const handleLoadMore = useCallback(() => {
    if (onLoadMore) onLoadMore();
  }, [onLoadMore]);

  if (!blogPosts || blogPosts.length === 0) {
    return (
      <EmptyState
        title="هیچ مقاله‌ای یافت نشد 😕"
        description="به زودی مطالب بیشتری در این بخش منتشر خواهد شد."
        className="py-20"
      />
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <BlogCard key={post.id} {...post} onReadMore={handleReadMore} />
        ))}
      </div>

      {onLoadMore && (
        <div className="text-center mt-12">
          <button
            onClick={handleLoadMore}
            disabled={isLoading}
            className="bg-[#CB1B1B] text-white px-8 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#CB1B1B] focus:ring-opacity-50 cursor-pointer"
          >
            {isLoading ? "در حال بارگذاری..." : "مشاهده مقالات بیشتر"}
          </button>
        </div>
      )}
    </>
  );
};

BlogGrid.displayName = "BlogGrid";

export default BlogGrid;
