import HeroSection from "@/components/HeroSection";
import TrainerGrid from "@/components/TrainerGrid";
import FeaturesSection from "@/components/FeaturesSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <FeaturesSection />
      <TrainerGrid />
    </div>
  );
};

export default Index;
