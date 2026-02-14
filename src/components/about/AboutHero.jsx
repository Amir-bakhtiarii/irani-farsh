import { memo } from "react";
import aboutimg from "../../assets/images/about-us.png";

const AboutHero = memo(() => (
  <section className="bg-white rounded-lg shadow-md p-8 mb-16">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <article>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          ایرانی فرش، خانه اصالت و زیبایی
        </h2>
        <p className="text-gray-600 leading-7 mb-6">
          ما در ایرانی فرش، با بیش از دو دهه تجربه در زمینه فروش و عرضه
          فرش‌های دست‌بافت و ماشینی، متعهد به ارائه بهترین محصولات با کیفیت
          عالی و قیمت مناسب هستیم. هدف ما حفظ و ترویج هنر فرش‌بافی ایرانی و
          ارائه تجربه‌ای منحصر به فرد به مشتریان عزیزمان است.
        </p>
        <p className="text-gray-600 leading-7">
          تیم ما متشکل از کارشناسان مجرب و متخصصان فرش است که با دقت و حساسیت،
          بهترین فرش‌ها را از سراسر ایران انتخاب و به شما عرضه می‌کنند.
        </p>
      </article>

      <figure className="rounded-lg h-80 overflow-hidden">
        <img
          src={aboutimg}
          alt="نمایی از فرش‌های ایرانی در فروشگاه ایرانی فرش"
          className="w-full h-full object-cover"
        />
      </figure>
    </div>
  </section>
));

AboutHero.displayName = "AboutHero";

export default AboutHero;
