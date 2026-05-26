"use client";
import ShoppingBagIcon from "@heroicons/react/24/outline/ShoppingBagIcon";
import toast from "react-hot-toast";

const AddToCart = ({ product }) => {
  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingIndex = cart.findIndex((item) => item.id === product.id);

    if (existingIndex !== -1) {
      cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="mt-4">
      <button
        onClick={handleAddToCart}
        className="flex flex-row items-center gap-2 bg-green-900 hover:bg-green-800 text-sm text-white py-2 px-4 rounded-full"
      >
        <ShoppingBagIcon className="h-6 w-6" />
        Buy for ${product.price}
      </button>
    </div>
  );
};

export default AddToCart;
