import ProductCard from "./ProductCard";

const meta = {
  title: "Components/ProductCard",
  component: ProductCard,
  tags: ["autodocs"],
  argTypes: {
    inStock: { control: "boolean" },
    onAddToCart: { action: "addedToCart" }
  }
};

export default meta;

export const InStock = {
  args: {
    title: "Mechanical Keyboard",
    category: "Hardware",
    price: "$129",
    description: "Compact 75% wireless keyboard with hot-swappable tactile switches.",
    inStock: true,
    badge: "Popular"
  }
};

export const OnSale = {
  args: {
    title: "USB-C Studio Mic",
    category: "Audio",
    price: "$79",
    description: "Cardioid condenser microphone tuned for clear voice calls and demos.",
    inStock: true,
    badge: "20% Off"
  }
};

export const OutOfStock = {
  args: {
    title: "Ultrawide Monitor 34\"",
    category: "Displays",
    price: "$499",
    description: "WQHD curved IPS panel with single-cable USB-C power delivery.",
    inStock: false,
    badge: "Restocking"
  }
};
