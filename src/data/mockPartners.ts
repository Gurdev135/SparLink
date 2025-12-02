import { Partner } from "@/types/partner";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";
import trainer4 from "@/assets/trainer-4.jpg";
import trainer5 from "@/assets/trainer-5.jpg";
import trainer6 from "@/assets/trainer-6.jpg";
import trainer7 from "@/assets/trainer-7.jpg";
import trainer8 from "@/assets/trainer-8.jpg";
import trainer9 from "@/assets/trainer-9.jpg";
import trainer10 from "@/assets/trainer-10.jpg";
import trainer11 from "@/assets/trainer-11.jpg";
import trainer12 from "@/assets/trainer-12.jpg";
import trainer13 from "@/assets/trainer-13.jpg";

export const mockPartners: Partner[] = [
  {
    id: "1",
    name: "Marcus Rodriguez",
    image: trainer1,
    bio: "1 year boxing and pads, wants a solid partner for light sparring.",
    location: "Shoreditch, London",
    rating: 4.9,
    sessionsCompleted: 247,
    activities: [
      { id: "1", name: "Boxing", category: "striking" },
      { id: "2", name: "Pad Work", category: "pads" },
      { id: "3", name: "Sparring", category: "sparring" },
    ],
    pricing: {
      hourly: 32,
      daily: 150,
    },
    availability: "Mon-Fri, 6am-8pm",
    verified: true,
  },
  {
    id: "2",
    name: "Sarah Chen",
    image: trainer2,
    bio: "1 year Muay Thai, happy to drill basics with anyone consistent.",
    location: "Northern Quarter, Manchester",
    rating: 5.0,
    sessionsCompleted: 189,
    activities: [
      { id: "4", name: "Muay Thai", category: "striking" },
      { id: "5", name: "Kickboxing", category: "striking" },
      { id: "6", name: "Pad Holding", category: "pads" },
    ],
    pricing: {
      hourly: 38,
      daily: 165,
    },
    availability: "Tue-Sat, 10am-6pm",
    verified: true,
  },
  {
    id: "3",
    name: "Jake Thompson",
    image: trainer3,
    bio: "1 year conditioning and boxing basics; wants a reliable pad partner.",
    location: "Merchant City, Glasgow",
    rating: 4.8,
    sessionsCompleted: 312,
    activities: [
      { id: "7", name: "Running", category: "cardio" },
      { id: "8", name: "Boxing Basics", category: "striking" },
      { id: "9", name: "Conditioning", category: "fitness" },
    ],
    pricing: {
      hourly: 28,
      daily: 130,
    },
    availability: "Mon-Sun, 5am-9pm",
    verified: true,
  },
  {
    id: "4",
    name: "Priya Patel",
    image: trainer3,
    bio: "1 year lifting and pads; wants a steady partner to build pace.",
    location: "Jewellery Quarter, Birmingham",
    rating: 4.7,
    sessionsCompleted: 204,
    activities: [
      { id: "10", name: "Pads & Conditioning", category: "pads" },
      { id: "11", name: "Cardio Circuits", category: "cardio" },
    ],
    pricing: {
      hourly: 30,
      daily: 140,
    },
    availability: "Mon-Sat, 7am-7pm",
    verified: true,
  },
  {
    id: "5",
    name: "Tom Evans",
    image: trainer1,
    bio: "1 year boxing footwork; just wants a mate to train with.",
    location: "Harbourside, Bristol",
    rating: 4.6,
    sessionsCompleted: 178,
    activities: [
      { id: "12", name: "Footwork", category: "fitness" },
      { id: "13", name: "Light Sparring", category: "sparring" },
    ],
    pricing: {
      hourly: 0,
      daily: 0,
    },
    availability: "Wed-Sun, 8am-6pm",
    verified: false,
  },
  {
    id: "6",
    name: "Aisha Khan",
    image: trainer2,
    bio: "1 year striking drills; wants a partner to keep combos sharp.",
    location: "Chapel Allerton, Leeds",
    rating: 4.9,
    sessionsCompleted: 233,
    activities: [
      { id: "14", name: "Pad Rounds", category: "pads" },
      { id: "15", name: "Striking Drills", category: "striking" },
    ],
    pricing: {
      hourly: 35,
      daily: 170,
    },
    availability: "Tue-Sun, 9am-8pm",
    verified: true,
  },
  {
    id: "7",
    name: "Liam O'Connor",
    image: trainer3,
    bio: "1 year boxing and mobility; open to light sparring, free to train.",
    location: "Baltic Triangle, Liverpool",
    rating: 4.7,
    sessionsCompleted: 152,
    activities: [
      { id: "16", name: "Boxing Basics", category: "striking" },
      { id: "17", name: "Mobility", category: "fitness" },
    ],
    pricing: {
      hourly: 0,
      daily: 0,
    },
    availability: "Mon-Fri, 6am-4pm",
    verified: false,
  },
  {
    id: "8",
    name: "Emily Wright",
    image: trainer1,
    bio: "1 year cardio and pads; looking for a partner to keep pace up.",
    location: "Pontcanna, Cardiff",
    rating: 4.8,
    sessionsCompleted: 195,
    activities: [
      { id: "18", name: "Tempo Runs", category: "cardio" },
      { id: "19", name: "Pad Flow", category: "pads" },
    ],
    pricing: {
      hourly: 24,
      daily: 115,
    },
    availability: "Mon-Sat, 6am-6pm",
    verified: true,
  },
  {
    id: "9",
    name: "Ben Fraser",
    image: trainer2,
    bio: "1 year heavy bag work; happy to meet up and drill for free.",
    location: "Jesmond, Newcastle",
    rating: 4.6,
    sessionsCompleted: 167,
    activities: [
      { id: "20", name: "Heavy Bag", category: "fitness" },
      { id: "21", name: "Partner Drills", category: "sparring" },
    ],
    pricing: {
      hourly: 0,
      daily: 0,
    },
    availability: "Tue-Sun, 10am-8pm",
    verified: false,
  },
  {
    id: "10",
    name: "Chloe Martin",
    image: trainer3,
    bio: "1 year light pads and core; wants a chill partner to learn with.",
    location: "Lanes, Brighton",
    rating: 4.5,
    sessionsCompleted: 141,
    activities: [
      { id: "22", name: "Technical Pads", category: "pads" },
      { id: "23", name: "Core Strength", category: "fitness" },
    ],
    pricing: {
      hourly: 20,
      daily: 105,
    },
    availability: "Mon-Fri, 9am-5pm",
    verified: false,
  },
  {
    id: "11",
    name: "Daniel Hughes",
    image: trainer1,
    bio: "1 year mitt work; looking for balance drills with a partner.",
    location: "Cathedral Quarter, Belfast",
    rating: 4.8,
    sessionsCompleted: 208,
    activities: [
      { id: "24", name: "Mitt Work", category: "pads" },
      { id: "25", name: "Defense Drills", category: "striking" },
    ],
    pricing: {
      hourly: 27,
      daily: 120,
    },
    availability: "Tue-Sat, 7am-3pm",
    verified: true,
  },
  {
    id: "12",
    name: "Sophie Green",
    image: trainer2,
    bio: "1 year box-fit style; wants someone to split rounds and sprints.",
    location: "River Cam, Cambridge",
    rating: 4.7,
    sessionsCompleted: 174,
    activities: [
      { id: "26", name: "Box-Fit", category: "fitness" },
      { id: "27", name: "Sprints", category: "cardio" },
    ],
    pricing: {
      hourly: 31,
      daily: 145,
    },
    availability: "Mon-Sun, 6am-8pm",
    verified: true,
  },
  {
    id: "13",
    name: "Callum Reid",
    image: trainer3,
    bio: "1 year rhythm and shadowboxing; wants a partner to stay sharp.",
    location: "Leith, Edinburgh",
    rating: 4.6,
    sessionsCompleted: 162,
    activities: [
      { id: "28", name: "Shadowboxing", category: "striking" },
      { id: "29", name: "Rhythm Pads", category: "pads" },
    ],
    pricing: {
      hourly: 25,
      daily: 125,
    },
    availability: "Tue-Sun, 11am-8pm",
    verified: false,
  },
];
