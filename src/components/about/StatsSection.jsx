import { memo, useEffect, useRef, useState } from "react";

const StatsSection = memo(() => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  const stats = [
    { id: "exp", value: 20, suffix: "+", label: "سال تجربه" },
    { id: "happy", value: 1000, suffix: "+", label: "مشتری راضی" },
    { id: "products", value: 500, suffix: "+", label: "محصول متنوع" },
    { id: "support", value: "24/7", label: "پشتیبانی" },
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // وقتی اولین‌بار دیده شد، observer قطع می‌شود
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={containerRef} className="bg-[#CB1B1B] rounded-lg p-8 mb-12">
      <h2 className="text-3xl font-bold text-white text-center mb-8">
        آمار و دستاوردهای ما
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, index) => (
          <div
            key={stat.id}
            className={`transform transition-all duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: `${index * 150}ms` }}
            aria-live="polite"
          >
            <div className="text-4xl font-bold text-white mb-2">
              {/* اگر مقدار عددیست، می‌توان آن را اینجا با انیمیشن شمارش رندر کرد */}
              {typeof stat.value === "number"
                ? stat.value.toLocaleString("fa-IR") + (stat.suffix || "")
                : stat.value}
            </div>
            <div className="text-white/90 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
});

StatsSection.displayName = "StatsSection";
export default StatsSection;
