# ایرانی فرش - فروشگاه آنلاین فرش

یک فروشگاه آنلاین مدرن و کاربرپسند برای خرید انواع فرش‌های ایرانی با React و Tailwind CSS

## ✨ ویژگی‌های اصلی

### 🛍️ مدیریت محصولات

- نمایش کامل محصولات با تصاویر، توضیحات و مشخصات فنی
- صفحه جزئیات محصول با گالری تصاویر
- دسته‌بندی فرش‌های دست‌بافت و ماشینی
- نمایش وضعیت موجودی محصولات

### 🔍 جستجو و فیلتر

- جستجوی پیشرفته در نام، توضیحات و مشخصات محصولات
- فیلتر بر اساس قیمت (زیر ۳ میلیون، ۳-۸ میلیون، بالای ۸ میلیون)
- فیلتر بر اساس نوع فرش (دست‌بافت، ماشینی)
- نمایش تعداد نتایج جستجو

### 🛒 سبد خرید پیشرفته

- افزودن/حذف محصولات از سبد خرید
- تغییر تعداد محصولات
- محاسبه خودکار قیمت کل و هزینه ارسال
- نمایش پیشرفت تا دریافت ارسال رایگان
- ذخیره‌سازی سبد خرید در localStorage
- نمایش تعداد محصولات سبد در header

### 💖 علاقه‌مندی‌ها

- اضافه/حذف محصولات از لیست علاقه‌مندی‌ها
- نمایش وضعیت علاقه‌مندی در صفحه محصول

### 👤 احراز هویت

- فرم ثبت‌نام با اعتبارسنجی کامل
- فرم ورود ساده و کاربرپسند
- مدیریت validation برای تمام فیلدها

### 📱 طراحی ریسپانسیو

- سازگار با تمام دستگاه‌ها (موبایل، تبلت، دسکتاپ)
- منوی همبرگری برای موبایل
- نمایش متفاوت محصولات در موبایل (اسکرول افقی)

### 🎨 UI/UX مدرن

- استفاده از فونت IRANSans
- انیمیشن‌های نرم و جذاب
- Loading states برای تجربه بهتر کاربر
- Toast notifications برای بازخورد فوری
- Modal های قابل استفاده مجدد

## 🛠️ تکنولوژی‌های استفاده شده

- **React 19** - کتابخانه اصلی UI
- **Redux Toolkit** - مدیریت state پیشرفته و بهینه
- **Vite** - ابزار build و development
- **React Router DOM** - مدیریت routing
- **Tailwind CSS** - استایل‌دهی utility-first
- **React Icons** - آیکون‌های متنوع
- **React Hot Toast** - نمایش پیام‌ها
- **Swiper** - اسلایدر تصاویر

## 📁 ساختار پروژه

```
src/
├── components/          # کامپوننت‌های قابل استفاده مجدد
│   ├── about/          # کامپوننت‌های صفحه درباره ما
│   ├── blog/           # کامپوننت‌های وبلاگ
│   ├── contact/        # کامپوننت‌های تماس با ما
│   ├── homepage/       # کامپوننت‌های صفحه اصلی
│   ├── signup/         # کامپوننت‌های ثبت نام
│   ├── Button.jsx      # کامپوننت دکمه عمومی
│   ├── Modal.jsx       # کامپوننت مودال عمومی
│   ├── CartBadge.jsx   # نمایش تعداد محصولات سبد
│   ├── ProductCard.jsx # کارت محصول
│   ├── ProductGrid.jsx # گرید محصولات
│   ├── ProductFilters.jsx # فیلترهای محصولات
│   └── ...
├── store/              # Redux Store
│   ├── index.js        # پیکربندی store
│   └── cartSlice.js    # slice سبد خرید
├── hooks/              # Custom hooks
│   └── useCart.js      # hook سبد خرید
├── utils/              # توابع کمکی
│   └── helpers.js      # helper functions
├── constants/          # داده‌های ثابت
│   ├── products.js     # اطلاعات محصولات
│   └── pathes.js       # مسیرها
├── pages/              # صفحات اصلی (بهینه‌شده)
│   ├── HomePage.jsx
│   ├── ProductsPage.jsx
│   ├── ProductsDetailPage.jsx
│   ├── ShoppingPage.jsx
│   └── ...
├── routes/             # تنظیمات routing
│   └── Router.jsx
├── layout/             # Layout اصلی
│   └── Layout.jsx
└── assets/             # فایل‌های استاتیک
    ├── fonts/          # فونت‌های فارسی
    └── images/         # تصاویر
```

## 🚀 نصب و راه‌اندازی

### پیش‌نیازها

- Node.js (نسخه 16 یا بالاتر)
- npm یا yarn

### مراحل نصب

1. **کلون کردن پروژه**

```bash
git clone [repository-url]
cd irani-farsh
```

2. **نصب dependencies**

```bash
npm install
```

3. **اجرای پروژه در حالت development**

```bash
npm run dev
```

4. **Build برای production**

```bash
npm run build
```

5. **پیش‌نمایش build**

```bash
npm run preview
```

## 📋 اسکریپت‌های موجود

- `npm run dev` - اجرای سرور development
- `npm run build` - ساخت نسخه production
- `npm run preview` - پیش‌نمایش نسخه build شده
- `npm run lint` - بررسی کد با ESLint

## 🎯 ویژگی‌های کلیدی پیاده‌سازی شده

### مدیریت State با Redux Toolkit

- Redux store بهینه‌شده برای مدیریت سبد خرید
- ذخیره‌سازی خودکار در localStorage
- محاسبه پیشرفته قیمت و هزینه ارسال
- Selectors بهینه‌شده برای عملکرد بالا

### جستجو و فیلتر پیشرفته

- جستجو در چندین فیلد محصول
- فیلتر ترکیبی قیمت و دسته‌بندی
- نمایش تعداد نتایج

### UI Components قابل استفاده مجدد

- Button با انواع مختلف (primary, secondary, outline, etc.)
- Modal با اندازه‌های مختلف
- EmptyState برای صفحات خالی
- CartBadge برای نمایش تعداد آیتم‌ها

### Responsive Design

- Mobile-first approach
- Breakpoint های مختلف برای تبلت و دسکتاپ
- منوی همبرگری در موبایل

## 🔧 تنظیمات و شخصی‌سازی

### تغییر رنگ اصلی

رنگ اصلی پروژه در فایل `src/index.css` تعریف شده:

```css
:root {
  --primary-color: #cb1b1b;
}
```

### اضافه کردن محصولات جدید

محصولات در فایل `src/constants/products.js` تعریف شده‌اند.

### تغییر threshold ارسال رایگان

در فایل `src/contexts/CartContext.jsx` قابل تغییر است:

```javascript
const freeShippingThreshold = 5000000; // ۵ میلیون تومان
```

## 🐛 رفع مشکلات رایج

### مشکل فونت فارسی

اگر فونت‌های فارسی نمایش داده نمی‌شوند، مسیر فونت‌ها را در `src/index.css` بررسی کنید.

### مشکل localStorage

در حالت SSR یا حالت development، localStorage ممکن است در دسترس نباشد. کد مربوطه این موارد را handle می‌کند.

## 🤝 مشارکت در پروژه

1. Fork کنید
2. یک branch جدید بسازید (`git checkout -b feature/amazing-feature`)
3. تغییرات خود را commit کنید (`git commit -m 'Add some amazing feature'`)
4. Push کنید (`git push origin feature/amazing-feature`)
5. یک Pull Request باز کنید

## 📄 لایسنس

این پروژه تحت لایسنس MIT منتشر شده است.

## 📞 تماس و پشتیبانی

برای سوالات و پیشنهادات می‌توانید با ما در ارتباط باشید.

---

**ساخته شده با ❤️ برای عاشقان فرش ایرانی**
