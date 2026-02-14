import HeroSection from "../components/homepage/HeroSection";
import FirstCategoryGrid from "../components/homepage/FirstCategoryGrid";
import HandmadeCarpets from "../components/homepage/HandmadeCarpets";
import MachineCarpets from "../components/homepage/MachineCarpets";
import SecondCategoryGrid from "../components/homepage/SecondCategoryGrid";
import MembershipHero from "../components/homepage/MembershipHero";

function HomePage() {
  return (
    <>
      <HeroSection />
      <FirstCategoryGrid />
      <HandmadeCarpets />
      <SecondCategoryGrid />
      <MachineCarpets />
      <MembershipHero />
    </>
  );
}

export default HomePage;
