
"use client";

import { useState, useEffect } from "react";

const OrderInfo = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadCart = () => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartItems(cart);
    };

    useEffect(() => {
        loadCart();
        window.addEventListener("cartUpdated", loadCart);
        return () => window.removeEventListener("cartUpdated", loadCart);
    }, []);

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => {
            return total + (item.price * (item.quantity || 1));
        }, 0).toFixed(2);
    };

    const handleCheckout = async () => {
        try {
            setLoading(true);
            const response = await fetch("/api/checkout", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ items: cartItems }),
            });

            if (!response.ok) {
                throw new Error("Checkout request failed");
            }

            const { url } = await response.json();

            if (url) {
                window.location.href = url;
            } else {
                throw new Error("No checkout URL received");
            }
        } catch (error) {
            console.error("Checkout error:", error);
            alert("An error occurred: " + error.message);
            setLoading(false);
        }
    };

    return (
        <div className="border-2 border-gray-300 rounded-md p-4">    
            <h1 className="text-2xl font-bold mb-6">Order Summary</h1>
            <div className="space-y-4 mb-6">
                <div className="flex justify-between text-lg">
                    <span>Subtotal:</span>
                    <span>${calculateTotal()}</span>
                </div>
                <div className="flex justify-between text-lg">
                    <span>Shipping:</span>
                    <span>$0.00</span>
                </div>
                <div className="border-t pt-4 flex justify-between text-2xl font-bold">
                    <span>Total:</span>
                    <span>${calculateTotal()}</span>
                </div>
            </div>
            <button onClick={handleCheckout} disabled={loading || cartItems.length === 0} className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-lg">
                {loading ? "Processing..." : "Proceed to Payment"}
            </button>
        </div>
    )
}   

export default OrderInfo;