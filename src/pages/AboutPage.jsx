import AboutHero from "../components/about/AboutHero";
import TeamSection from "../components/about/TeamSection";
import FeaturesGrid from "../components/about/FeaturesGrid";
import StatsSection from "../components/about/StatsSection";

function AboutPage() {
  return (
    <div className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#CB1B1B] mb-4">درباره ما</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            داستان ما و تعهدمان به ارائه بهترین فرش‌های ایرانی
          </p>
        </div>
        <AboutHero />
        <FeaturesGrid />
        <StatsSection />
        <TeamSection />
      </div>
    </div>
  );
}

export default AboutPage;
