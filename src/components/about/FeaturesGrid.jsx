import { IoStar } from "react-icons/io5";
import { FaShieldAlt, FaTruck } from "react-icons/fa";

const FeaturesGrid = () => {
  const features = [
    {
      icon: <IoStar />,
      title: "کیفیت برتر",
      description:
        "تمام محصولات ما با بالاترین استانداردهای کیفیت انتخاب و عرضه می‌شوند",
    },
    {
      icon: <FaTruck />,
      title: "تحویل سریع",
      description: "ارسال رایگان و تحویل سریع در سراسر کشور با بسته‌بندی مناسب",
    },
    {
      icon: <FaShieldAlt />,
      title: "ضمانت کیفیت",
      description: "تمام محصولات ما دارای ضمانت کیفیت و خدمات پس از فروش هستند",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      {features.map((feature, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-md p-6 text-center group hover:shadow-lg transition-shadow duration-300"
        >
          <div className="bg-[#CB1B1B] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
            <span className="text-2xl">{feature.icon}</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3">
            {feature.title}
          </h3>
          <p className="text-gray-600 leading-relaxed">{feature.description}</p>
        </div>
      ))}
    </div>
  );
};

FeaturesGrid.displayName = "FeaturesGrid";

export default FeaturesGrid;
