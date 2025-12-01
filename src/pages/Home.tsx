import { useState } from "react";
import SwipeableCard from "@/components/SwipeableCard";
import BottomNav from "@/components/BottomNav";
import { mockPartners } from "@/data/mockPartners";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const Home = () => {
  const [partners, setPartners] = useState(mockPartners);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipeLeft = () => {
    setTimeout(() => {
      if (currentIndex < partners.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    }, 300);
  };

  const handleSwipeRight = () => {
    setTimeout(() => {
      if (currentIndex < partners.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    }, 300);
  };

  const resetCards = () => {
    setCurrentIndex(0);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="p-6 pb-4">
        <h1 className="text-4xl font-bold text-foreground mb-2">FIND YOUR PARTNER</h1>
        <p className="text-muted-foreground">Swipe to discover training partners near you</p>
      </div>

      {/* Card Stack */}
      <div className="px-6 relative" style={{ height: "calc(100vh - 220px)" }}>
        {currentIndex >= partners.length ? (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <p className="text-2xl font-bold text-foreground mb-4">No more partners</p>
            <p className="text-muted-foreground mb-6">You've seen all available partners</p>
            <Button
              onClick={resetCards}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
              size="lg"
            >
              <RefreshCw className="w-5 h-5 mr-2" />
              START OVER
            </Button>
          </div>
        ) : (
          <>
            {partners
              .slice(currentIndex, currentIndex + 2)
              .reverse()
              .map((partner, index) => (
                <SwipeableCard
                  key={partner.id}
                  partner={partner}
                  onSwipeLeft={index === 1 ? handleSwipeLeft : undefined}
                  onSwipeRight={index === 1 ? handleSwipeRight : undefined}
                />
              ))}
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Home;
