import type { Audience } from "./types";

export const audienceStyles: Record<
  Audience,
  { text: string; background: string; border: string; glow: string }
> = {
  customer: {
    text: "text-accent",
    background: "bg-accent-tint",
    border: "hover:border-accent/60",
    glow: "bg-accent",
  },
  driver: {
    text: "text-ride",
    background: "bg-ride-tint",
    border: "hover:border-ride/60",
    glow: "bg-ride",
  },
  fooder: {
    text: "text-food",
    background: "bg-food-tint",
    border: "hover:border-food/60",
    glow: "bg-food",
  },
  servicer: {
    text: "text-services",
    background: "bg-services-tint",
    border: "hover:border-services/60",
    glow: "bg-services",
  },
};
