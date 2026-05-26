"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";

const OrderCart = () => {
  const [cartItems, setCartItems] = useState([]);

  const loadCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  };

  useEffect(() => {
    loadCart();
    window.addEventListener("cartUpdated", loadCart);
    return () => window.removeEventListener("cartUpdated", loadCart);
  }, []);

  const handleQuantityChange = (index, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(index);
      return;
    }
    const updatedCart = [...cartItems];
    updatedCart[index].quantity = newQuantity;
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.success(`${updatedCart[index].name} quantity updated!`);
  };

  const handleRemoveItem = (index) => {
    const removedName = cartItems[index].name;
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.error(`${removedName} removed from cart!`);
  };

  return (
    <div className="border-2 border-gray-300 rounded-md p-4">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 mb-6">Your cart is empty</p>
          <Link
            href="/store"
            className="bg-green-900 hover:bg-green-800 text-white font-bold px-6 py-2 rounded-lg"
          >
            Go to Shop
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-2 border-gray-300 p-4 rounded-lg"
            >
              <Image
                src={item.cover}
                alt={item.name}
                width={100}
                height={100}
                className="rounded-md"
              />
              <div className="flex-1">
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-green-600 font-bold">
                  ${(item.price * (item.quantity || 1)).toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    handleQuantityChange(index, (item.quantity || 1) - 1)
                  }
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  −
                </button>
                <span className="px-3 font-bold">{item.quantity || 1}</span>
                <button
                  onClick={() =>
                    handleQuantityChange(index, (item.quantity || 1) + 1)
                  }
                  className="bg-green-900 hover:bg-green-800 text-white px-3 py-1 rounded"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderCart;
