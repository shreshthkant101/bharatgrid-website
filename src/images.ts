// Photographs for Resku and Resku Business, from Unsplash (Unsplash License: free for commercial use; credited anyway), served from
// Unsplash's image service in the size each screen needs. Real places and everyday scenes only: none of
// these show our team, our office, our classes or our members, and captions never say they do.
export type Img = { id: string; alt: string; credit: string; position?: string };

export const IMAGES = {
  family: {
    id: "photo-1567122087721-47b09b61e1d1",
    alt: "A family of three generations smiling outdoors",
    credit: "Ashwini Chaudhary (Monty)",
    position: "50% 35%",
  },
  nightRoad: {
    id: "photo-1612709940821-088f5509b7c4",
    alt: "Cars and motorcycles on a city road at night",
    credit: "Abhijeet Gaikwad",
  },
  bus: {
    id: "photo-1707158758017-03d2e2a8bbec",
    alt: "A city bus waiting at a stop in the evening",
    credit: "A M",
    position: "40% 55%",
  },
} satisfies Record<string, Img>;

const WIDTHS = [480, 800, 1200, 1600, 2200];
export const imgUrl = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72`;
export const srcSet = (id: string) => WIDTHS.map((w) => `${imgUrl(id, w)} ${w}w`).join(", ");
