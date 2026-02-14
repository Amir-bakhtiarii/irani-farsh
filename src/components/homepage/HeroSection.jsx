import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import arrow from "../../assets/images/arrow.svg";
import heroSection from "../../assets/images/hero-section.png";
import heroButton1 from "../../assets/images/hero-button1.svg";
import heroButton2 from "../../assets/images/hero-button2.svg";

function AnimationWrapper({
  children,
  from = "right",
  isVisible,
  className = "",
}) {
  const direction =
    from === "right"
      ? "translate-x-10 md:translate-x-16"
      : "-translate-x-10 md:-translate-x-16";

  return (
    <div
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? "opacity-100 translate-x-0" : `opacity-0 ${direction}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-10">
          <AnimationWrapper
            isVisible={isVisible}
            from="right"
            className="w-full md:w-1/2 text-center md:text-right"
          >
            <h1 className="text-base sm:text-2xl md:text-3xl xl:text-4xl font-extrabold leading-tight mb-4 text-gray-900 whitespace-nowrap">
              خرید راحت فرش ، در{" "}
              <span className="text-[#CB1B1B]">ایرانی فرش</span>
            </h1>
            <p className="text-base sm:text-xl font-medium leading-relaxed text-gray-700 mb-8">
              با ایـــرانی فرش در سریع‌ترین زمان ممکن فرش خودت رو سفارش بده و از
              تنوع بی‌نظیر فرش‌ها لذت ببر.
            </p>

            <div className="flex justify-center md:justify-start gap-4 sm:gap-6">
              <Link to="/products">
                <img
                  src={heroButton1}
                  alt="فروشگاه"
                  className="h-10 md:h-12 cursor-pointer transition-transform hover:-translate-y-0.5"
                />
              </Link>
              <img
                src={heroButton2}
                alt="راهنما"
                className="h-10 md:h-12 cursor-pointer transition-transform hover:-translate-y-0.5"
              />
            </div>
          </AnimationWrapper>

          <AnimationWrapper
            isVisible={isVisible}
            from="left"
            className="w-full md:w-1/2 relative flex justify-center md:justify-end"
          >
            <img
              src={heroSection}
              alt="hero"
              className="w-full max-w-md sm:max-w-lg md:max-w-full rounded-lg object-cover"
            />
            <img
              src={arrow}
              alt="arrow"
              className="hidden md:block absolute left-5 bottom-12"
            />
          </AnimationWrapper>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
