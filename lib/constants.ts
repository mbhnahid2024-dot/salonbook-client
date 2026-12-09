import {
  Brush,
  Droplets,
  Flower2,
  Hand,
  Palette,
  Scissors,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export const CATEGORIES: { name: string; icon: LucideIcon }[] = [
  { name: "Haircut & Styling", icon: Scissors },
  { name: "Hair Coloring", icon: Palette },
  { name: "Hair Treatment", icon: Droplets },
  { name: "Facial & Skincare", icon: Sparkles },
  { name: "Makeup", icon: Brush },
  { name: "Manicure & Pedicure", icon: Hand },
  { name: "Spa & Massage", icon: Flower2 },
];
export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);

export const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
];

export const SALON = {
  phone: "+880 1700-000000",
  email: "hello@salonbook.com",
  address: "House 12, Road 5, GEC Circle, Chattogram, Bangladesh",
  hours: ["Sat – Thu: 9:00 AM – 8:00 PM", "Friday: 3:00 PM – 9:00 PM"],
};
