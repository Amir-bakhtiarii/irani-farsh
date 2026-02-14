import carpet1 from "../assets/images/carpet1.png";
import carpet2 from "../assets/images/carpet2.png";
import carpet3 from "../assets/images/carpet3.png";
import carpet4 from "../assets/images/carpet4.png";
import carpet5 from "../assets/images/carpet5.png";
import carpet6 from "../assets/images/carpet6.png";
import carpet7 from "../assets/images/carpet7.png";
import carpet8 from "../assets/images/carpet8.png";

const createProduct = (
  id,
  name,
  price,
  image,
  category,
  description,
  dimensions,
  material,
  origin,
  colors,
  inStock,
  gallery
) => ({
  id,
  name,
  price,
  priceNumber: parseInt(
    price
      .replace(/[,\s\u06F0-\u06F9]/g, "")
      .replace(/[\u06F0-\u06F9]/g, (d) => "0123456789"[d.charCodeAt(0) - 1776])
  ),
  image,
  category,
  description,
  dimensions,
  material,
  origin,
  colors,
  inStock,
  gallery,
});

export const handmadeCarpets = [
  createProduct(
    1,
    "فرش دست بافت زانیس طرح ماربل زمینه نوک مدادی",
    "8,900,000 تومان",
    carpet2,
    "دست‌بافت",
    "فرش دست‌بافت زیبا با طرح ماربل و زمینه نوک مدادی که با بهترین مواد اولیه و توسط بافندگان ماهر تولید شده است.",
    "3x2 متر",
    "پشم و ابریشم",
    "کاشان",
    ["نوک مدادی", "طلایی", "کرم"],
    true,
    [carpet2, carpet1, carpet3]
  ),
  createProduct(
    2,
    "فرش دست بافت سهند طرح آترینا زمینه سورمه ای",
    "6,500,000 تومان",
    carpet4,
    "دست‌بافت",
    "فرش دست‌بافت با طرح کلاسیک آترینا و زمینه سورمه‌ای که زیبایی خاصی به فضای شما می‌بخشد.",
    "2x3 متر",
    "پشم",
    "تبریز",
    ["سورمه‌ای", "قرمز", "کرم"],
    true,
    [carpet4, carpet2, carpet5]
  ),
  createProduct(
    3,
    "فرش ماشینی لوکس سهند زمینه سرمه ای",
    "12,000,000 تومان",
    carpet6,
    "دست‌بافت",
    "فرش لوکس با کیفیت بالا و طراحی منحصر به فرد که برای فضاهای مدرن و کلاسیک مناسب است.",
    "4x3 متر",
    "پشم و ابریشم",
    "اصفهان",
    ["سرمه‌ای", "طلایی", "نقره‌ای"],
    true,
    [carpet6, carpet7, carpet8]
  ),
  createProduct(
    4,
    "فرش کهن دست بافت سهند زمینه سرمه ای",
    "2,500,000 تومان",
    carpet1,
    "دست‌بافت",
    "فرش کهن با طرح سنتی و زمینه سرمه‌ای که نمایانگر هنر اصیل ایرانی است.",
    "2x1.5 متر",
    "پشم",
    "همدان",
    ["سرمه‌ای", "قرمز", "آبی"],
    false,
    [carpet1, carpet2, carpet4]
  ),
];

export const machineCarpets = [
  createProduct(
    5,
    "فرش ماشینی نگین مشهد زمینه فیلی",
    "3,200,000 تومان",
    carpet3,
    "ماشینی",
    "فرش ماشینی با کیفیت عالی و طرح زیبا که برای استفاده روزمره مناسب است.",
    "2x3 متر",
    "آکریلیک",
    "مشهد",
    ["فیلی", "کرم", "طلایی"],
    true,
    [carpet3, carpet4, carpet5]
  ),
  createProduct(
    6,
    "فرش ماشینی رادین طرح شاه عباسی آرامش زمینه کرم",
    "5,300,000 تومان",
    carpet7,
    "ماشینی",
    "فرش ماشینی با طرح کلاسیک شاه عباسی که آرامش و زیبایی را به خانه شما می‌آورد.",
    "3x4 متر",
    "پلی‌پروپیلن",
    "کاشان",
    ["کرم", "قرمز", "آبی"],
    true,
    [carpet7, carpet8, carpet1]
  ),
  createProduct(
    7,
    "فرش ماشینی مشهد طرح افشان زمینه کرم",
    "1,800,000 تومان",
    carpet8,
    "ماشینی",
    "فرش ماشینی اقتصادی با طرح افشان زیبا و زمینه کرم رنگ.",
    "2x3 متر",
    "پلی‌پروپیلن",
    "مشهد",
    ["کرم", "قهوه‌ای", "طلایی"],
    true,
    [carpet8, carpet1, carpet2]
  ),
  createProduct(
    8,
    "فرش ماشینی ماهساره طرح آترینا زمینه آبی",
    "4,100,000 تومان",
    carpet5,
    "ماشینی",
    "فرش ماشینی مدرن با طرح آترینا و زمینه آبی که فضای شما را متحول می‌کند.",
    "3x2 متر",
    "آکریلیک",
    "اصفهان",
    ["آبی", "کرم", "طلایی"],
    true,
    [carpet5, carpet6, carpet7]
  ),
];

export const allProducts = [...handmadeCarpets, ...machineCarpets];
