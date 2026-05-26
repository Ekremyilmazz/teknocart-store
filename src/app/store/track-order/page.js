"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const TrackOrderPage = () => {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (!data.name) router.push("/store/login?redirect=/store/track-order");
      });
  }, []);

  const handleSearch = async () => {
    if (!orderId.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/orders/${orderId}`);
      if (!res.ok) {
        setOrder(null);
      } else {
        const data = await res.json();
        setOrder(data);
      }
    } catch {
      setOrder(null);
    } finally {
      setSearched(true);
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "delivered": return "text-green-600";
      case "shipped":
      case "in transit": return "text-blue-600";
      case "processing": return "text-yellow-600";
      default: return "text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Track Order</h1>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter Order Number (e.g., ORD-001)"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-lg disabled:opacity-50"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </div>

        {searched && !order && (
          <div className="bg-red-50 border border-red-200 p-6 rounded-lg text-red-600">
            Order not found. Please check the order number and try again.
          </div>
        )}

        {order && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold">{order.orderNumber}</h2>
                <p className="text-gray-600">
                  Ordered on {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span className={`text-lg font-bold capitalize ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>

            <div className="border-t pt-4 mb-4">
              <h3 className="font-bold mb-3">Items</h3>
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between py-2 border-b last:border-b-0">
                  <span>{item.name}</span>
                  <span className="text-gray-600">x{item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between pt-2">
                <span className="font-bold">Total:</span>
                <span className="font-bold text-lg">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackOrderPage;