"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import OrderCart from "@/components/cart/OrderCart";
import OrderInfo from "@/components/cart/OrderInfo";

const CartPage = () => {
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (!data.name) router.push("/store/login?redirect=/store/cart");
      });
  }, []);

  return (
    <div className="p-6 flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-2/3">
        <OrderCart />
      </div>
      <div className="w-full md:w-1/3">
        <OrderInfo />
      </div>
    </div>
  );
};

export default CartPage;
