import { Button } from "@/components/ui/button";
import { Star, MapPin, Award } from "lucide-react";

interface Trainer {
  id: number;
  name: string;
  specialty: string;
  image: string;
  rating: number;
  sessions: number;
  rate: number;
  location: string;
  experience: string;
}

interface TrainerCardProps {
  trainer: Trainer;
  delay?: number;
}

const TrainerCard = ({ trainer, delay = 0 }: TrainerCardProps) => {
  return (
    <div 
      className="group rounded-2xl overflow-hidden bg-card border-2 border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-slide-up"
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Trainer Image */}
      <div className="relative h-80 overflow-hidden">
        <img 
          src={trainer.image} 
          alt={trainer.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/40 to-transparent" />
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-background/95 backdrop-blur-sm px-3 py-2 rounded-lg flex items-center gap-1 shadow-lg">
          <Star className="w-4 h-4 text-primary fill-primary" />
          <span className="font-bold text-foreground">{trainer.rating}</span>
        </div>

        {/* Name and Specialty Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-2xl font-bold text-primary-foreground mb-1">
            {trainer.name}
          </h3>
          <p className="text-primary-foreground/90 font-medium">
            {trainer.specialty}
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Award className="w-4 h-4 text-primary" />
          <span className="text-sm">{trainer.experience}</span>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-sm">{trainer.location}</span>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Per Session</p>
              <p className="text-3xl font-bold text-foreground">
                £{trainer.rate}
                <span className="text-lg text-muted-foreground">/hr</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Sessions</p>
              <p className="text-2xl font-bold text-primary">{trainer.sessions}</p>
            </div>
          </div>

          <Button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold tracking-wide transition-all hover:shadow-lg"
            size="lg"
          >
            BOOK SESSION
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TrainerCard;
