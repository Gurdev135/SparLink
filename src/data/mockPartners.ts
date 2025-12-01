import { Partner } from "@/types/partner";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";

export const mockPartners: Partner[] = [
  {
    id: "1",
    name: "Marcus Rodriguez",
    image: trainer1,
    bio: "Former pro boxer with 15 years experience. Love helping people improve their striking technique and conditioning.",
    location: "Downtown, NYC",
    rating: 4.9,
    sessionsCompleted: 247,
    activities: [
      { id: "1", name: "Boxing", category: "striking" },
      { id: "2", name: "Pad Work", category: "pads" },
      { id: "3", name: "Sparring", category: "sparring" },
    ],
    pricing: {
      hourly: 75,
      daily: 450,
    },
    availability: "Mon-Fri, 6am-8pm",
    verified: true,
  },
  {
    id: "2",
    name: "Sarah Chen",
    image: trainer2,
    bio: "National Muay Thai champion. Specializing in technical striking and fight preparation.",
    location: "West Side, LA",
    rating: 5.0,
    sessionsCompleted: 189,
    activities: [
      { id: "4", name: "Muay Thai", category: "striking" },
      { id: "5", name: "Kickboxing", category: "striking" },
      { id: "6", name: "Pad Holding", category: "pads" },
    ],
    pricing: {
      hourly: 85,
      daily: 500,
    },
    availability: "Tue-Sat, 10am-6pm",
    verified: true,
  },
  {
    id: "3",
    name: "Jake Thompson",
    image: trainer3,
    bio: "Olympic certified trainer. Great for conditioning, running, and general fitness alongside striking basics.",
    location: "North Loop, Chicago",
    rating: 4.8,
    sessionsCompleted: 312,
    activities: [
      { id: "7", name: "Running", category: "cardio" },
      { id: "8", name: "Boxing Basics", category: "striking" },
      { id: "9", name: "Conditioning", category: "fitness" },
    ],
    pricing: {
      hourly: 70,
      daily: 400,
    },
    availability: "Mon-Sun, 5am-9pm",
    verified: true,
  },
];
