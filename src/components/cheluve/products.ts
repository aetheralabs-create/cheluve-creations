import sriLakshmiHeritageHaramSet from "@/assets/products/sri-lakshmi-heritage-haram-set.jpeg.asset.json";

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
];

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
