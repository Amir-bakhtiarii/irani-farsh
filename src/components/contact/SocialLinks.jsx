import { memo } from "react";
import { FaInstagram, FaLinkedin, FaTelegram } from "react-icons/fa";

const SocialLinks = memo(() => {
  const socialPlatforms = [
    {
      name: "Instagram",
      icon: <FaInstagram className="cursor-pointer text-gray-500 hover:text-red-500 text-4xl transition" />,
      href: "#",
    },
    {
      name: "Telegram",
      icon: <FaTelegram className="cursor-pointer text-gray-500 hover:text-blue-500 text-4xl transition" />,
      href: "#",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin className="cursor-pointer text-gray-500 hover:text-blue-500 text-4xl transition" />,
      href: "#",
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        ما را دنبال کنید
      </h2>
      <div className="flex gap-4">
        {socialPlatforms.map((platform) => (
          <a
            key={platform.name}
            href={platform.href}
            className={`${
              platform.bgColor
            } text-white p-3 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-${
              platform.name === "Instagram"
                ? "red"
                : platform.name === "Telegram"
                ? "blue"
                : "blue"
            }-500`}
            aria-label={`${platform.name} صفحه`}
          >
            <span className="text-lg">{platform.icon}</span>
          </a>
        ))}
      </div>
    </div>
  );
});

SocialLinks.displayName = "SocialLinks";

export default SocialLinks;
