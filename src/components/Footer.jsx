import { FaInstagram, FaTelegram, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";
import enamad from "../assets/images/enamad.svg";

const footerLinks = [
  { title: "فرش‌های دست‌بافت", items: ["اصیل ایرانی", "نفیس", "کلکسیونی", "مدرن", "عشایری"] },
  { title: "فرش‌های ماشینی", items: ["طرح کلاسیک", "طرح مدرن", "وینتیج", "لوکس", "ساده"] },
  { title: "سایر محصولات", items: ["تابلو فرش", "گلیم", "جاجیم", "پادری", "کناره"] },
];

// کامپوننت کوچک برای ستون لینک‌ها
const FooterColumn = ({ title, items }) => (
  <div className="w-full sm:w-auto xl:mr-20 text-center lg:text-right">
    <h3 className="text-base sm:text-lg font-bold border-b pb-1 border-gray-300 mb-3">{title}</h3>
    <ul className="space-y-3 md:space-y-2 text-sm sm:text-base text-[#444859]">
      {items.map((item, i) => (
        <li key={i}>
          <Link to="/products" className="hover:text-[#CB1B1B] transition-colors">{item}</Link>
        </li>
      ))}
    </ul>
  </div>
);

// کامپوننت کوچک برای آیکون‌های شبکه اجتماعی
const SocialIcons = ({ className }) => (
  <div className={`flex gap-5 text-xl sm:text-2xl text-[#444859] ${className}`}>
    <FaInstagram className="cursor-pointer hover:text-red-500 transition" aria-label="Instagram"/>
    <FaTelegram className="cursor-pointer hover:text-blue-500 transition" aria-label="Telegram"/>
    <FaLinkedin className="cursor-pointer hover:text-blue-700 transition" aria-label="LinkedIn"/>
  </div>
);

const Footer = () => {
  return (
    <footer className="bg-[#F9F9F9] px-4 md:px-10 lg:px-24 pt-10 pb-6">

      {/* بخش لینک‌ها و معرفی */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 border-b border-gray-200 pb-8">
        
        {/* معرفی برند + متن + شبکه‌ها و نماد اعتماد دسکتاپ */}
        <div className="order-1 lg:order-1 col-span-1 flex flex-col gap-6">
          <h2 className="text-[#CB1B1B] text-xl sm:text-2xl font-bold mb-4 text-center lg:text-right">
            ایرانی فرش
          </h2>
          <p className="text-[#444859] leading-7 text-sm sm:text-base mb-6 max-w-[500px] mx-auto lg:mx-0 text-center lg:text-right">
            با ایرانی فرش همراه باشید و از زیبایی و اصالت فرش‌های متنوع و باکیفیت ما لذت ببرید.
            خرید آسان، تحویل سریع و خدمات پس از فروش حرفه‌ای تجربه‌ای متفاوت برای شما رقم خواهد زد.
          </p>

          {/* شبکه‌ها و نماد اعتماد دسکتاپ */}
          <div className="hidden lg:flex flex-col md:flex-row lg:flex-row items-stretch md:items-center lg:items-start justify-center md:justify-between lg:justify-between gap-6 text-right">
            <div className="flex justify-center md:justify-start lg:justify-start">
              <img src={enamad} alt="نماد اعتماد" className="h-14 sm:h-16 md:h-20 lg:h-24"/>
            </div>
            <div className="flex flex-col items-center md:items-start lg:items-end text-right gap-3 mt-2 md:mt-0 lg:mt-3">
              <p className="text-[#444859] text-sm sm:text-base font-semibold">
                تلفن پشتیبانی: ۰۲۱۲۵۴۶۴
              </p>
              <SocialIcons className="mt-3"/>
            </div>
          </div>
        </div>

        {/* ستون لینک‌ها */}
        <div className="order-2 lg:order-2 col-span-1 lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 gap-6 gap-y-8 place-items-center lg:place-items-start">
          {footerLinks.map((col, index) => (
            <FooterColumn key={index} {...col} />
          ))}
        </div>
      </div>

      {/* نسخه موبایل/تبلت: شبکه‌ها، تماس، نماد اعتماد وسط‌چین */}
      <div className="lg:hidden flex flex-row flex-wrap items-center justify-center gap-x-8 gap-y-4 mt-6 text-center">
        <p className="text-[#444859] text-sm sm:text-base font-semibold whitespace-nowrap">
          تلفن پشتیبانی: ۰۲۱۲۵۴۶۴
        </p>
        <SocialIcons />
        <img src={enamad} alt="نماد اعتماد" className="h-14 sm:h-16"/>
      </div>

      {/* کپی‌رایت */}
      <div className="mt-6 text-center text-xs sm:text-sm text-[#666]">
        © {new Date().getFullYear()} کلیه حقوق مادی و معنوی این وب سایت متعلق به{" "}
        <span className="text-[#CB1B1B]">ایرانی فرش</span> می باشد.
      </div>
    </footer>
  );
};

export default Footer;
