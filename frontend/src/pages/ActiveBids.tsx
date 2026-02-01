import { useEffect, useState } from "react";
import { getActiveBids, placeBid } from "../services/bid/bidService";
import { getBidHistory } from "../services/history/historyService";
import { useSelector } from "react-redux";

export default function ActiveBids() {
  const [bids, setBids] = useState<any[]>([]);
  const [selectedBid, setSelectedBid] = useState<any>(null);
const [bidAmounts, setBidAmounts] = useState<{ [key: number]: string }>({});

  const [bidHistory, setBidHistory] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const auth = useSelector((state: any) => state.auth);
console.log("Logged user:", auth.user);

  const fetchData = async () => {
    try {
      const data = await getActiveBids();
      setBids(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch active bids");
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

 const handlePlaceBid = async (bidId: number) => {
  const amount = bidAmounts[bidId];

  if (!amount || Number(amount) <= 0) {
    setError("Please enter a valid bid amount");
    return;
  }

  try {
    setError("");
    setSuccess("");

    await placeBid({
      bidId,
      bidAmount: Number(amount),
    });

    setSuccess("Bid placed successfully!");

    setBidAmounts(prev => ({ ...prev, [bidId]: "" }));

    fetchData();
  } catch (err: any) {
    setError(err.response?.data?.message || "Failed to place bid");
  }
};


  const viewHistory = async (bidId: number) => {
    try {
      const history = await getBidHistory(bidId);
      setBidHistory(history);
      setSelectedBid(bidId);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch history");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getTimeRemaining = (endTime: string) => {
    const now = new Date();
    const end = new Date(endTime);
    const diff = end.getTime() - now.getTime();

    if (diff <= 0) return "Ended";

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-cyan-400 text-3xl font-bold mb-6">Active Bids</h1>

      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded">
          {error}
        </div>
      )}
      {success && (
        <div className="bg-green-900/50 border border-green-500 text-green-200 px-4 py-3 rounded">
          {success}
        </div>
      )}

      {bids.length === 0 ? (
        <div className="bg-gray-900 p-8 rounded-xl border border-gray-800 text-center">
          <p className="text-gray-400 text-lg">No active bids available</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bids.map((bid) => (
            <div
              key={bid.id}
              className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-cyan-500/50 transition"
            >
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-cyan-400 mb-2">
                  {bid.Diamond?.name || "Unknown Diamond"}
                </h3>
                <p className="text-gray-400 text-sm">
                  Base Price: ${bid.Diamond?.basePrice || 0}
                </p>
                <p className="text-gray-400 text-sm">
                  Current Highest Bid:{" "}
                  <span className="text-yellow-400 font-bold">
                    ${bid.bidAmount || 0}
                  </span>
                </p>
                {bid.User && (
                  <p className="text-gray-400 text-sm">
                    Current Bidder: {bid.User.name}
                  </p>
                )}
              </div>

              <div className="mb-4 p-3 bg-gray-800 rounded border border-gray-700">
                <p className="text-sm text-gray-400 mb-1">Time Remaining</p>
                <p className="text-lg font-semibold text-cyan-400">
                  {getTimeRemaining(bid.endTime)}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Ends: {formatDate(bid.endTime)}
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Your Bid Amount (must be ≥ ${bid.bidAmount || bid.Diamond?.basePrice || 0})
                  </label>
                  <input
                    type="number"
                    className="w-full p-3 bg-gray-800 border border-gray-700 rounded text-white"
                    placeholder="Enter bid amount"
  value={bidAmounts[bid.id] || ""}
onChange={(e) =>
  setBidAmounts({
    ...bidAmounts,
    [bid.id]: e.target.value
  })
}
                    min={bid.bidAmount || bid.Diamond?.basePrice || 0}
                    step="0.01"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handlePlaceBid(bid.id)}
                    className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 rounded transition"
                  >
                    Place Bid
                  </button>
                  <button
                    onClick={() => viewHistory(bid.id)}
                    className="bg-gray-700 hover:bg-gray-600 text-white font-semibold px-4 py-3 rounded transition"
                  >
                    History
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bid History Modal */}
      {selectedBid && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-cyan-400">
                Bid History
              </h3>
              <button
                onClick={() => {
                  setSelectedBid(null);
                  setBidHistory([]);
                }}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            {bidHistory.length === 0 ? (
              <p className="text-gray-400">No history available</p>
            ) : (
              <div className="space-y-2">
                {bidHistory.map((history: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-3 bg-gray-800 rounded border border-gray-700"
                  >
                    <p className="text-sm">
                      <span className="text-gray-400">Old Amount:</span>{" "}
                      <span className="text-red-400">${history.oldAmount}</span>{" "}
                      → <span className="text-gray-400">New Amount:</span>{" "}
                      <span className="text-green-400">${history.newAmount}</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(history.createdAt)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
