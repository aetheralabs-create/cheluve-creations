export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export const products: Product[] = [];

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
