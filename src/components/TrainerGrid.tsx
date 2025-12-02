import TrainerCard from "@/components/TrainerCard";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";

const trainers = [
  {
    id: 1,
    name: 'Marcus "The Hammer" Rodriguez',
    specialty: "Boxing & Kickboxing",
    image: trainer1,
    rating: 4.9,
    sessions: 247,
    rate: 32,
    location: "Shoreditch Boxing Club, London",
    experience: "1 year boxing; wants a pad partner",
  },
  {
    id: 2,
    name: 'Sarah "Iron Fist" Chen',
    specialty: "Muay Thai & MMA",
    image: trainer2,
    rating: 5.0,
    sessions: 189,
    rate: 0,
    location: "Northern Quarter Combat, Manchester",
    experience: "1 year Muay Thai; happy to train for free",
  },
  {
    id: 3,
    name: 'Jake "Lightning" Thompson',
    specialty: "Boxing & Conditioning",
    image: trainer3,
    rating: 4.8,
    sessions: 312,
    rate: 28,
    location: "Merchant City Gym, Glasgow",
    experience: "1 year basics; looking for a consistent partner",
  },
];

const TrainerGrid = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            FEATURED TRAINERS
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse our top-rated training partners and book your first session
            today
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <TrainerCard
              key={trainer.id}
              trainer={trainer}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainerGrid;
