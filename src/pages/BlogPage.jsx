import BlogHero from "../components/blog/BlogHero";
import BlogGrid from "../components/blog/BlogGrid";

function BlogPage() {
  return (
    <main className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-4">
        <BlogHero />
        <BlogGrid />
      </div>
    </main>
  );
}

export default BlogPage;
