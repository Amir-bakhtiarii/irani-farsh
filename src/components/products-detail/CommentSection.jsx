import { useState } from "react";
import { FaStar, FaThumbsUp, FaThumbsDown } from "react-icons/fa";
import { commentsData as initialComments } from "../../constants/commentsData";

const CommentBox = () => {
  const [comments, setComments] = useState(initialComments);

  const [userSelection, setUserSelection] = useState(
    initialComments.reduce((acc, c) => ({ ...acc, [c.id]: null }), {})
  );

  const handleLike = (id) => {
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        let newLikes = c.likes;
        let newDislikes = c.dislikes;

        if (userSelection[id] === "like") {
          newLikes -= 1;
          setUserSelection((prev) => ({ ...prev, [id]: null }));
        } else {
          newLikes += 1;
          if (userSelection[id] === "dislike") newDislikes -= 1;
          setUserSelection((prev) => ({ ...prev, [id]: "like" }));
        }

        return { ...c, likes: newLikes, dislikes: newDislikes };
      })
    );
  };

  const handleDislike = (id) => {
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c; // فقط روی همان کامنت
        let newLikes = c.likes;
        let newDislikes = c.dislikes;

        if (userSelection[id] === "dislike") {
          newDislikes -= 1;
          setUserSelection((prev) => ({ ...prev, [id]: null }));
        } else {
          newDislikes += 1;
          if (userSelection[id] === "like") newLikes -= 1;
          setUserSelection((prev) => ({ ...prev, [id]: "dislike" }));
        }

        return { ...c, likes: newLikes, dislikes: newDislikes };
      })
    );
  };

  return (
    <section className="bg-white py-10 px-4">
      <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">
        نظرات و دیدگاه کاربران
      </h2>

      <div className="space-y-4 max-w-3xl mx-auto">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="border rounded-lg shadow-sm p-4 flex flex-col gap-2 text-gray-700"
          >
            {/* نام کاربر + عکس + تاریخ */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={comment.avatar}
                  alt={comment.user}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <h3 className="font-semibold">{comment.user}</h3>
              </div>
              <span className="text-sm text-gray-400">{comment.date}</span>
            </div>

            {/* امتیاز ستاره‌ای */}
            <div className="flex items-center gap-1 text-yellow-400">
              {Array.from({ length: 5 }, (_, i) => (
                <FaStar
                  key={i}
                  className={
                    i < comment.rating ? "text-yellow-400" : "text-gray-300"
                  }
                />
              ))}
            </div>

            {/* متن نظر */}
            <p className="leading-relaxed text-sm">{comment.text}</p>

            {/* لایک و دیسلایک */}
            <div className="flex items-center gap-6 text-gray-600 mt-2">
              <button
                onClick={() => handleLike(comment.id)}
                className={`flex items-center gap-2 transition ${
                  userSelection[comment.id] === "like"
                    ? "text-green-600"
                    : "hover:text-green-600"
                }`}
              >
                <FaThumbsUp /> <span>{comment.likes}</span>
              </button>

              <button
                onClick={() => handleDislike(comment.id)}
                className={`flex items-center gap-2 transition ${
                  userSelection[comment.id] === "dislike"
                    ? "text-red-600"
                    : "hover:text-red-600"
                }`}
              >
                <FaThumbsDown /> <span>{comment.dislikes}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <button className="px-6 py-2 bg-[#CB1B1B] text-white rounded-lg hover:bg-[#9E1515] transition cursor-pointer">
          دیدن باقی نظرات
        </button>
      </div>
    </section>
  );
};

export default CommentBox;
