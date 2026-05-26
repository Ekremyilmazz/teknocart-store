"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

const SuccessPage = () => {
  const [ordered, setOrdered] = useState(false);

  useEffect(() => {
    if (ordered) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) return;

    const total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

    fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: "guest",
        items: cart.map((item) => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity || 1,
        })),
        total,
      }),
    }).then(() => {
      localStorage.removeItem("cart");
      window.dispatchEvent(new Event("cartUpdated"));
      setOrdered(true);
      toast.success("Order placed successfully!");
    });
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <div className="mb-6">
          <CheckCircle className="w-16 h-16 mx-auto text-green-500" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h1>
        <p className="text-gray-600 mb-8">Thank you for your purchase. Your order has been confirmed.</p>
        <Link href="/store/track-order">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg">
            Track Order
          </button>
        </Link>
      </div>
    </div>
  );
};

export default SuccessPage;