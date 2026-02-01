import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers } from "../services/user/userService";
import { getBids, getLiveBids } from "../services/bid/bidService";
import { getDiamonds } from "../services/diamond/diamondService";
import { getMyResults } from "../services/result/resultService";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalBids: 0,
    activeBids: 0,
    totalDiamonds: 0,
    declaredResults: 0,
  });

  const fetchStats = async () => {
    try {
      const [users, bids, liveBids, diamonds, results] = await Promise.all([
        getUsers(),
        getBids(),
        getLiveBids(),
        getDiamonds(),
        getMyResults(),
      ]);

      setStats({
        totalUsers: users.length,
        activeUsers: users.filter((u: any) => u.isActive).length,
        totalBids: bids.length,
        activeBids: liveBids.length,
        totalDiamonds: diamonds.length,
        declaredResults: results.length,
      });
    } catch (err) {
      console.error("Failed to fetch stats:", err);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      subtitle: `${stats.activeUsers} active`,
      color: "cyan",
    },
    {
      title: "Total Bids",
      value: stats.totalBids,
      subtitle: `${stats.activeBids} active`,
      color: "yellow",
    },
    {
      title: "Total Diamonds",
      value: stats.totalDiamonds,
      subtitle: "In system",
      color: "purple",
    },
    {
      title: "Declared Results",
      value: stats.declaredResults,
      subtitle: "Completed",
      color: "green",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-yellow-400 text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-gray-700 transition"
          >
            <h3 className="text-gray-400 text-sm mb-2">{card.title}</h3>
            <p className={`text-3xl font-bold text-${card.color}-400 mb-1`}>
              {card.value}
            </p>
            <p className="text-gray-500 text-xs">{card.subtitle}</p>
          </div>
        ))}
      </div>

      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 mt-6">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="font-semibold mb-2">Manage Users</h3>
            <p className="text-sm text-gray-400 mb-3">
              Create, activate, or deactivate users
            </p>
            <Link
              to="/admin/users"
              className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold"
            >
              Go to Users →
            </Link>
          </div>
          <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="font-semibold mb-2">Manage Bids</h3>
            <p className="text-sm text-gray-400 mb-3">
              Create and monitor diamond bids
            </p>
            <Link
              to="/admin/bids"
              className="text-yellow-400 hover:text-yellow-300 text-sm font-semibold"
            >
              Go to Bids →
            </Link>
          </div>
          <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="font-semibold mb-2">Declare Results</h3>
            <p className="text-sm text-gray-400 mb-3">
              View and declare auction winners
            </p>
            <Link
              to="/admin/results"
              className="text-green-400 hover:text-green-300 text-sm font-semibold"
            >
              Go to Results →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
