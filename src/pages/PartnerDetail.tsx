import { useParams, useNavigate } from "react-router-dom";
import { mockPartners } from "@/data/mockPartners";
import BottomNav from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Star, Award, Clock, Bookmark, BookmarkCheck } from "lucide-react";
import ActivityTag from "@/components/ActivityTag";
import { activityIcons } from "@/lib/activityIcons";
import { useUser } from "@/lib/useUserStore";
import { toast } from "sonner";

const PartnerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const partner = mockPartners.find((p) => p.id === id);
  const { user, toggleSave } = useUser();
  const isSaved = partner ? user.savedPartnerIds.includes(partner.id) : false;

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

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Image */}
      <div className="relative h-96">
        <img
          src={partner.image}
          alt={partner.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 w-10 h-10 bg-background/95 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>

        {/* Rating Badge */}
        <div className="absolute top-6 right-6 bg-background/95 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-1">
          <Star className="w-4 h-4 text-primary fill-primary" />
          <span className="font-bold text-foreground">{partner.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-12 relative z-10">
        <div className="bg-card rounded-3xl p-6 shadow-xl border-2 border-border">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-start justify-between mb-2">
              <h1 className="text-4xl font-bold text-foreground">{partner.name}</h1>
              {partner.verified && (
                <Award className="w-6 h-6 text-primary flex-shrink-0" />
              )}
            </div>
            
            <div className="flex items-center gap-2 text-muted-foreground mb-4">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{partner.location}</span>
            </div>

            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-primary fill-primary" />
                <span className="font-medium">{partner.rating} rating</span>
              </div>
              <div className="w-1 h-1 bg-border rounded-full" />
              <span className="font-medium">{partner.sessionsCompleted} sessions</span>
            </div>
          </div>

          {/* Bio */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-foreground mb-2">ABOUT</h3>
            <p className="text-muted-foreground leading-relaxed">{partner.bio}</p>
          </div>

          {/* Activities */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-foreground mb-3">ACTIVITIES</h3>
            <div className="flex flex-wrap gap-2">
              {partner.activities.map((activity) => (
                <ActivityTag
                  key={activity.id}
                  icon={activityIcons[activity.category]}
                  label={activity.name}
                />
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-foreground mb-2">AVAILABILITY</h3>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" />
              <span>{partner.availability}</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-foreground mb-4">PRICING</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted/50 rounded-2xl p-4 border-2 border-border">
                <p className="text-sm text-muted-foreground mb-1">1 Hour Session</p>
                <p className="text-3xl font-bold text-foreground">£{partner.pricing.hourly}</p>
              </div>
              <div className="bg-muted/50 rounded-2xl p-4 border-2 border-border">
                <p className="text-sm text-muted-foreground mb-1">Full Day</p>
                <p className="text-3xl font-bold text-foreground">£{partner.pricing.daily}</p>
              </div>
            </div>
          </div>

          {/* Book Button */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={() => {
                if (!user.isSignedIn) {
                  toast.error("Sign in to save partners");
                  navigate("/sign-in");
                  return;
                }
                toggleSave(partner.id);
                toast.success(isSaved ? "Removed from saved" : "Saved to profile");
              }}
              className="h-14"
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="w-5 h-5 mr-2" />
                  Saved
                </>
              ) : (
                <>
                  <Bookmark className="w-5 h-5 mr-2" />
                  Save
                </>
              )}
            </Button>
            <Button
              onClick={() => navigate(`/booking/${partner.id}`)}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg h-14"
              size="lg"
            >
              BOOK NOW
            </Button>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default PartnerDetail;
