import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getActiveBids } from "../services/bid/bidService";
import { getMyResults } from "../services/result/resultService";
import { useSelector } from "react-redux";

export default function UserDashboard() {
  const [stats, setStats] = useState({
    activeBids: 0,
    myBids: 0,
    wins: 0,
  });
  const auth = useSelector((state: any) => state.auth);

  const fetchStats = async () => {
    try {
      const [activeBidsData, resultsData] = await Promise.all([
        getActiveBids(),
        getMyResults(),
      ]);

      const myBids = activeBidsData.filter(
        (bid: any) => bid.User?.email === auth?.user?.email
      );

      const wins = resultsData.filter(
        (result: any) =>
          result.Bid?.User?.email === auth?.user?.email ||
          result.winnerUserId === auth?.user?.id
      );

      setStats({
        activeBids: activeBidsData.length,
        myBids: myBids.length,
        wins: wins.length,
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
      title: "Active Bids",
      value: stats.activeBids,
      subtitle: "Available to bid",
      color: "cyan",
      link: "/user/active-bids",
    },
    {
      title: "My Bids",
      value: stats.myBids,
      subtitle: "Bids I've placed",
      color: "yellow",
      link: "/user/history",
    },
    {
      title: "Wins",
      value: stats.wins,
      subtitle: "Auctions won",
      color: "green",
      link: "/user/results",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-cyan-400 text-3xl font-bold mb-6">
        User Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, idx) => (
          <Link
            key={idx}
            to={card.link}
            className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-cyan-500/50 transition"
          >
            <h3 className="text-gray-400 text-sm mb-2">{card.title}</h3>
            <p className={`text-3xl font-bold text-${card.color}-400 mb-1`}>
              {card.value}
            </p>
            <p className="text-gray-500 text-xs">{card.subtitle}</p>
          </Link>
        ))}
      </div>

      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 mt-6">
        <h2 className="text-xl font-semibold mb-4 text-cyan-400">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="font-semibold mb-2">Place Bids</h3>
            <p className="text-sm text-gray-400 mb-3">
              View and participate in active diamond auctions
            </p>
            <Link
              to="/user/active-bids"
              className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold"
            >
              Go to Active Bids →
            </Link>
          </div>
          <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="font-semibold mb-2">My History</h3>
            <p className="text-sm text-gray-400 mb-3">
              View your bid history and edit records
            </p>
            <Link
              to="/user/history"
              className="text-yellow-400 hover:text-yellow-300 text-sm font-semibold"
            >
              Go to History →
            </Link>
          </div>
          <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
            <h3 className="font-semibold mb-2">Results</h3>
            <p className="text-sm text-gray-400 mb-3">
              Check win/lose status of declared auctions
            </p>
            <Link
              to="/user/results"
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
