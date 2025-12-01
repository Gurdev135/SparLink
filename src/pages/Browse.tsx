import { useState } from "react";
import { mockPartners } from "@/data/mockPartners";
import BottomNav from "@/components/BottomNav";
import { useNavigate } from "react-router-dom";
import { MapPin, Star } from "lucide-react";
import ActivityTag from "@/components/ActivityTag";
import { activityIcons } from "@/lib/activityIcons";

const Browse = () => {
  const navigate = useNavigate();
  const [partners] = useState(mockPartners);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="p-6 pb-4 sticky top-0 bg-background z-10 border-b-2 border-border">
        <h1 className="text-4xl font-bold text-foreground mb-2">BROWSE ALL</h1>
        <p className="text-muted-foreground">{partners.length} training partners available</p>
      </div>

      {/* Partners List */}
      <div className="p-6 space-y-4">
        {partners.map((partner) => (
          <button
            key={partner.id}
            onClick={() => navigate(`/partner/${partner.id}`)}
            className="w-full bg-card rounded-2xl overflow-hidden border-2 border-border hover:border-primary/50 transition-all hover:shadow-lg"
          >
            <div className="flex gap-4 p-4">
              {/* Image */}
              <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src={partner.image}
                  alt={partner.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1 text-left">
                <h3 className="text-xl font-bold text-foreground mb-1">{partner.name}</h3>
                
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <MapPin className="w-3 h-3 text-primary" />
                  <span className="text-xs">{partner.location}</span>
                </div>

                <div className="flex flex-wrap gap-1 mb-2">
                  {partner.activities.slice(0, 2).map((activity) => (
                    <ActivityTag
                      key={activity.id}
                      icon={activityIcons[activity.category]}
                      label={activity.name}
                      variant="small"
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    <span className="text-sm font-medium text-foreground">{partner.rating}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-foreground">
                      ${partner.pricing.hourly}
                      <span className="text-xs text-muted-foreground">/hr</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <BottomNav />
    </div>
  );
};

export default Browse;
