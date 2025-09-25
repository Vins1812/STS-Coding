import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import RecommendedProducts from "../components/RecommendedProducts";

export default function Index() {
  return (
    <div className="min-h-screen bg-vsk-lightgray">
      <Header />
      <HeroSection />
      <RecommendedProducts />
    </div>
  );
}
