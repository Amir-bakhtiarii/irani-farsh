import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center ">
      <h1 className="text-8xl font-extrabold text-red-600 mb-4">404</h1>
      <h2 className="text-3xl font-bold text-gray-800 mb-2">صفحه مورد نظر پیدا نشد</h2>
      <p className="text-gray-600 mb-6">
        متاسفانه صفحه‌ای که دنبال آن بودید وجود ندارد یا ممکن است حذف شده باشد.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition"
      >
        بازگشت به خانه
      </Link>
    </div>
  );
};

export default NotFoundPage;
