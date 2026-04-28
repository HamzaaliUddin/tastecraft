import type { Testimonial } from "@/types";

const avatar = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=200&q=80`;

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Amelia Hart",
    role: "Food Critic, Plate & Press",
    avatar: avatar("1494790108377-be9c29b29330"),
    rating: 5,
    quote:
      "Quietly confident cooking that lingers long after the last bite. The miso cod is reason enough to book a table.",
  },
  {
    id: "t2",
    name: "Marcus Lin",
    role: "Regular guest",
    avatar: avatar("1500648767791-00dcc994a43e"),
    rating: 5,
    quote:
      "We celebrated our anniversary here and the team made it feel like coming home. The wine pairings were extraordinary.",
  },
  {
    id: "t3",
    name: "Priya Anand",
    role: "Food Writer",
    avatar: avatar("1438761681033-6461ffad8d80"),
    rating: 5,
    quote:
      "Seasonal, soulful, and never showy. TasteCraft is the rare neighborhood spot you want to keep to yourself.",
  },
];
