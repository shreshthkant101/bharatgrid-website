// Stock photographs use Unsplash or Pexels; supplied assets are served locally.
// These are illustrative scenes, not photographs of our team, office, classes or members.
export type Img = { id: string; alt: string; credit?: string; position?: string; source?: "pexels" | "local"; set?: [string, number][]; library?: "Pexels" | "Unsplash" };

export const IMAGES = {
  // from Pexels (photo 14124346), served from this site so no third-party cookie comes with it
  familyTrip: {
    id: "/images/resku-family-car-1600.jpg",
    source: "local",
    set: [
      ["/images/resku-family-car-800.jpg", 800],
      ["/images/resku-family-car-1600.jpg", 1600],
    ],
    alt: "An Indian mother and father smiling with their child at a parked car",
    credit: "Patel Ankit",
    library: "Pexels",
    position: "50% 25%",
  },
  cabPassenger: {
    id: "/images/resku-cab-passenger.webp",
    source: "local",
    alt: "A woman looking out of a cab window at night, with city lights reflected in the glass",
    position: "55% 50%",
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
export function imgUrl(img: Img, w: number) {
  if (img.source === "local") return img.id;
  if (img.source === "pexels") return `https://images.pexels.com/photos/${img.id}/pexels-photo-${img.id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  return `https://images.unsplash.com/${img.id}?auto=format&fit=crop&w=${w}&q=72`;
}
export const srcSet = (img: Img) =>
  img.source === "local" ? img.set?.map(([src, w]) => `${src} ${w}w`).join(", ") : WIDTHS.map((w) => `${imgUrl(img, w)} ${w}w`).join(", ");
