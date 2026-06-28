import lakshmiPearlHaramSet from "@/assets/products/lakshmi-pearl-haram-set.jpeg.asset.json";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export const products: Product[] = [
  {
    id: "lakshmi-pearl-haram-set",
    name: "Lakshmi Pearl Haram Set",
    price: 1500,
    image: lakshmiPearlHaramSet.url,
  },
];

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
