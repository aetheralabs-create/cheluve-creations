import sriLakshmiHeritageHaramSet from "@/assets/products/sri-lakshmi-heritage-haram-set.jpeg.asset.json";
import emeraldKasuHeritageNecklaceSet from "@/assets/products/emerald-kasu-heritage-necklace-set.jpeg.asset.json";
import rubyRoyaleChokerSet from "@/assets/products/ruby-royale-choker-set.jpeg.asset.json";
import pinkLotusKasuNecklaceSet from "@/assets/products/pink-lotus-kasu-necklace-set.jpeg.asset.json";
import mayuraPearlJhumkaEarrings from "@/assets/products/mayura-pearl-jhumka-earrings.jpeg.asset.json";
import peacockPearlHeritageJhumkas from "@/assets/products/peacock-pearl-heritage-jhumkas.jpeg.asset.json";
import mahalakshmiRoyalBridalHaramSet from "@/assets/products/mahalakshmi-royal-bridal-haram-set.jpeg.asset.json";
import emeraldPaisleyEleganceSet from "@/assets/products/emerald-paisley-elegance-set.jpeg.asset.json";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export const products: Product[] = [
  {
    id: "sri-lakshmi-heritage-haram-set",
    name: "Sri Lakshmi Heritage Haram Set",
    price: 700,
    image: sriLakshmiHeritageHaramSet.url,
  },
  {
    id: "emerald-kasu-heritage-necklace-set",
    name: "Emerald Kasu Heritage Necklace Set",
    price: 800,
    image: emeraldKasuHeritageNecklaceSet.url,
  },
  {
    id: "ruby-royale-choker-set",
    name: "Ruby Royale Choker Set",
    price: 500,
    image: rubyRoyaleChokerSet.url,
  },
  {
    id: "pink-lotus-kasu-necklace-set",
    name: "Pink Lotus Kasu Necklace Set",
    price: 500,
    image: pinkLotusKasuNecklaceSet.url,
  },
  {
    id: "mayura-pearl-jhumka-earrings",
    name: "Mayura Pearl Jhumka Earrings",
    price: 650,
    image: mayuraPearlJhumkaEarrings.url,
  },
  {
    id: "peacock-pearl-heritage-jhumkas",
    name: "Peacock Pearl Heritage Jhumkas",
    price: 500,
    image: peacockPearlHeritageJhumkas.url,
  },
  {
    id: "mahalakshmi-royal-bridal-haram-set",
    name: "Mahalakshmi Royal Bridal Haram Set",
    price: 1500,
    image: mahalakshmiRoyalBridalHaramSet.url,
  },
  {
    id: "emerald-paisley-elegance-set",
    name: "Emerald Paisley Elegance Set",
    price: 500,
    image: emeraldPaisleyEleganceSet.url,
  },
];

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
