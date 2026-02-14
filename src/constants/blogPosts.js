import handmadecarpet from "../assets/images/handmade-carpet.png";
import persiancarpet from "../assets/images/persian-carpet.png";
import washingCarpet from "../assets/images/washing-carpet.png";

const blogPosts = [
  {
    id: 1,
    title: "راهنمای انتخاب فرش دست‌بافت",
    description:
      "نکات مهم برای انتخاب بهترین فرش دست‌بافت ایرانی که با کیفیت و اصالت همراه باشد",
    date: "15 خرداد 1404",
    image: handmadecarpet,
    gradientFrom: "from-red-100",
    gradientTo: "to-red-200",
  },
  {
    id: 2,
    title: "تاریخچه فرش ایرانی",
    description:
      "آشنایی با تاریخچه و فرهنگ فرش‌بافی در ایران و نقش آن در هنر و فرهنگ ایرانی",
    date: "12 اسفند 1403",
    image: persiancarpet,
    gradientFrom: "from-blue-100",
    gradientTo: "to-blue-200",
  },
  {
    id: 3,
    title: "نگهداری و شستشوی فرش",
    description:
      "روش‌های صحیح نگهداری و شستشوی فرش‌های دست‌بافت برای حفظ کیفیت و زیبایی",
    date: "10 بهمن 1403",
    image: washingCarpet,
    gradientFrom: "from-green-100",
    gradientTo: "to-green-200",
  },
];

export default blogPosts;
