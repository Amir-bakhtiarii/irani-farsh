import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { FaLocationDot, FaClock } from "react-icons/fa6";

const contactItems = [
  {
    icon: IoCall,
    title: "تلفن",
    details: ["۰۲۱۲۵۴۶۴", "۰۹۱۲۳۴۵۶۷۸۹"],
  },
  {
    icon: MdEmail,
    title: "ایمیل",
    details: ["info@iranifarsh.com", "support@iranifarsh.com"],
  },
  {
    icon: FaLocationDot,
    title: "آدرس",
    details: ["تهران، خیابان ولیعصر، پلاک ۱۲۳"],
  },
  {
    icon: FaClock,
    title: "ساعات کاری",
    details: ["شنبه تا پنج‌شنبه: ۹ صبح تا ۶ عصر", "جمعه: ۱۰ صبح تا ۲ عصر"],
  },
];

export default contactItems;
