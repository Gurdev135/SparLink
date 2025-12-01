export interface Partner {
  id: string;
  name: string;
  image: string;
  bio: string;
  location: string;
  rating: number;
  sessionsCompleted: number;
  activities: Activity[];
  pricing: {
    hourly: number;
    daily: number;
  };
  availability: string;
  verified?: boolean;
}

export interface Activity {
  id: string;
  name: string;
  category: "striking" | "sparring" | "cardio" | "fitness" | "pads";
}

export const activityCategories = {
  striking: { label: "Striking", color: "text-primary" },
  sparring: { label: "Sparring", color: "text-primary" },
  cardio: { label: "Cardio", color: "text-accent" },
  fitness: { label: "Fitness", color: "text-accent" },
  pads: { label: "Pads", color: "text-primary" },
};
