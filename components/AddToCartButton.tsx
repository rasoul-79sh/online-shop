"use client"; // این خط یادت نره!

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/useCart";

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
  }
}

const AddToCartButton = ({ product }: AddToCartButtonProps) => {
  const cart = useCart();

  return (
    <button 
      onClick={() => cart.addItem(product)}
      className="mt-10 w-full bg-blue-600 text-white py-5 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center gap-3"
    >
      <ShoppingCart size={22} />
      افزودن به سبد خرید
    </button>
  );
};

export default AddToCartButton;