import { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Partner } from "@/types/partner";
import { MapPin, Star, Award } from "lucide-react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import ActivityTag from "./ActivityTag";
import { activityIcons } from "@/lib/activityIcons";

interface SwipeableCardProps {
  partner: Partner;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

const SwipeableCard = ({ partner, onSwipeLeft, onSwipeRight }: SwipeableCardProps) => {
  const navigate = useNavigate();
  const [exitX, setExitX] = useState(0);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 100) {
      setExitX(200);
      onSwipeRight?.();
    } else if (info.offset.x < -100) {
      setExitX(-200);
      onSwipeLeft?.();
    }
  };

  return (
    <motion.div
      className="absolute inset-0 w-full"
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      animate={exitX !== 0 ? { x: exitX } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="bg-card rounded-3xl overflow-hidden shadow-2xl h-full flex flex-col">
        {/* Image Section */}
        <div className="relative h-[55%] overflow-hidden">
          <img
            src={partner.image}
            alt={partner.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/40 to-transparent" />
          
          {/* Rating Badge */}
          <div className="absolute top-4 right-4 bg-background/95 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-1">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="font-bold text-foreground">{partner.rating}</span>
          </div>

          {partner.verified && (
            <div className="absolute top-4 left-4 bg-primary/95 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-1">
              <Award className="w-4 h-4 text-primary-foreground" />
              <span className="text-xs font-bold text-primary-foreground">VERIFIED</span>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="flex-1 p-6 flex flex-col">
          <h2 className="text-3xl font-bold text-foreground mb-1">{partner.name}</h2>
          
          <div className="flex items-center gap-2 text-muted-foreground mb-3">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm">{partner.location}</span>
          </div>

          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{partner.bio}</p>

          {/* Activities */}
          <div className="flex flex-wrap gap-2 mb-4">
            {partner.activities.slice(0, 3).map((activity) => (
              <ActivityTag
                key={activity.id}
                icon={activityIcons[activity.category]}
                label={activity.name}
                variant="small"
              />
            ))}
          </div>

          {/* Pricing */}
          <div className="mt-auto space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ${partner.pricing.hourly}
                  <span className="text-sm text-muted-foreground">/hour</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-foreground">
                  ${partner.pricing.daily}
                  <span className="text-sm text-muted-foreground">/day</span>
                </p>
              </div>
            </div>

            <Button
              onClick={() => navigate(`/partner/${partner.id}`)}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg h-12"
              size="lg"
            >
              VIEW PROFILE
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SwipeableCard;
