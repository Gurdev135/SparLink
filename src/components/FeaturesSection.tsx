import { Target, Clock, MapPin, Shield } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Expert Training",
    description: "Connect with certified trainers specializing in boxing, Muay Thai, kickboxing, and more"
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Book sessions that fit your schedule, from early morning to late night"
  },
  {
    icon: MapPin,
    title: "Local & Convenient",
    description: "Find training partners near you or train at their preferred gym location"
  },
  {
    icon: Shield,
    title: "Verified Profiles",
    description: "All trainers are verified with ratings and reviews from real training sessions"
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            WHY CHOOSE US
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The fastest way to level up your striking game
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-xl bg-card hover:bg-gradient-to-br hover:from-card hover:to-accent/5 border-2 border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 mb-6 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
