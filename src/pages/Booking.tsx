import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockPartners } from "@/data/mockPartners";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, PoundSterling } from "lucide-react";
import { toast } from "sonner";
import { useUser } from "@/lib/useUserStore";

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const partner = mockPartners.find((p) => p.id === id);
  const [selectedOption, setSelectedOption] = useState<"hourly" | "daily" | null>(null);
  const { user, addBooking } = useUser();

  if (!partner) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold text-foreground mb-4">Partner not found</p>
          <Button onClick={() => navigate("/")}>Go Back</Button>
        </div>
      </div>
    );
  }

  const handleBooking = () => {
    if (!selectedOption) {
      toast.error("Please select a session type");
      return;
    }
    if (!user.isSignedIn) {
      toast.error("Please sign in to confirm bookings");
      navigate("/sign-in");
      return;
    }

    addBooking(partner.id, selectedOption);
    toast.success("Booking confirmed! Check your email for details.");
    setTimeout(() => navigate("/"), 2000);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="p-6 border-b-2 border-border sticky top-0 bg-background z-10">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-card rounded-full flex items-center justify-center border-2 border-border"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-3xl font-bold text-foreground">BOOK SESSION</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Partner Info */}
        <div className="bg-card rounded-2xl p-4 border-2 border-border flex items-center gap-4">
          <img
            src={partner.image}
            alt={partner.name}
            className="w-16 h-16 rounded-xl object-cover"
          />
          <div>
            <h3 className="text-xl font-bold text-foreground">{partner.name}</h3>
            <p className="text-sm text-muted-foreground">{partner.location}</p>
          </div>
        </div>

        {/* Session Type Selection */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">SELECT SESSION TYPE</h2>
          
          <div className="space-y-3">
            {/* Hourly Option */}
            <button
              onClick={() => setSelectedOption("hourly")}
              className={`w-full bg-card rounded-2xl p-6 border-2 transition-all ${
                selectedOption === "hourly"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-bold text-foreground">1 Hour Session</h3>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-foreground">£{partner.pricing.hourly}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground text-left">
                Perfect for a focused training session
              </p>
            </button>

            {/* Daily Option */}
            <button
              onClick={() => setSelectedOption("daily")}
              className={`w-full bg-card rounded-2xl p-6 border-2 transition-all ${
                selectedOption === "daily"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-bold text-foreground">Full Day</h3>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-foreground">£{partner.pricing.daily}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground text-left">
                Full day of training and conditioning
              </p>
            </button>
          </div>
        </div>

        {/* Payment Summary */}
        {selectedOption && (
          <div className="bg-muted/50 rounded-2xl p-6 border-2 border-border animate-slide-up">
            <h3 className="text-xl font-bold text-foreground mb-4">PAYMENT SUMMARY</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Session type</span>
                <span className="font-medium text-foreground">
                  {selectedOption === "hourly" ? "1 Hour" : "Full Day"}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Partner rate</span>
                <span className="font-medium text-foreground">
                  £{selectedOption === "hourly" ? partner.pricing.hourly : partner.pricing.daily}
                </span>
              </div>
              
              <div className="pt-3 border-t-2 border-border">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-foreground">Total</span>
                  <div className="flex items-center gap-1">
                    <PoundSterling className="w-5 h-5 text-primary" />
                    <span className="text-3xl font-bold text-primary">
                      {selectedOption === "hourly" ? partner.pricing.hourly : partner.pricing.daily}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Book Button */}
        <Button
          onClick={handleBooking}
          disabled={!selectedOption}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg h-14 disabled:opacity-50"
          size="lg"
        >
          CONFIRM BOOKING
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          By booking, you agree to our terms of service and cancellation policy
        </p>
      </div>

      <BottomNav />
    </div>
  );
};

export default Booking;
