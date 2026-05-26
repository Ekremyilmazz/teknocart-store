"use client";
import { useEffect, useState } from "react";

const StatCard = ({ title, value, color }) => (
  <div className={`bg-white rounded-lg shadow p-6 border-l-4 ${color}`}>
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-3xl font-bold mt-1">{value}</p>
  </div>
);

export default function DashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then((res) => res.json())
      .then((data) => setStats(data));
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Products" value={stats.totalProducts} color="border-green-500" />
        <StatCard title="Total Orders" value={stats.totalOrders} color="border-blue-500" />
        <StatCard title="Total Users" value={stats.totalUsers} color="border-purple-500" />
        <StatCard title="Total Revenue" value={`$${stats.totalRevenue.toFixed(2)}`} color="border-yellow-500" />
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
        {stats.recentOrders.length === 0 ? (
          <p className="text-gray-400">No orders yet</p>
        ) : (
          <table className="w-full">
            <thead className="border-b">
              <tr>
                <th className="text-left p-2">Order ID</th>
                <th className="text-left p-2">Total</th>
                <th className="text-left p-2">Status</th>
                <th className="text-left p-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((order) => (
                <tr key={order._id} className="border-b hover:bg-gray-50">
                  <td className="p-2 text-sm text-gray-500">{order._id.slice(-8)}</td>
                  <td className="p-2">${order.total}</td>
                  <td className="p-2 capitalize">{order.status}</td>
                  <td className="p-2 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}