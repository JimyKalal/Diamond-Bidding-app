import { useEffect, useState } from "react";
import { getActiveBids } from "../services/bid/bidService";
import { getBidHistory } from "../services/history/historyService";
import { useSelector } from "react-redux";

export default function MyHistory() {
  const [bids, setBids] = useState<any[]>([]);
  const [selectedBid, setSelectedBid] = useState<any>(null);
  const [bidHistory, setBidHistory] = useState<any[]>([]);
  const [error, setError] = useState("");
  const auth = useSelector((state: any) => state.auth);

  const fetchData = async () => {
    try {
      const data = await getActiveBids();
      // Get all bids (active and closed) - you might need to add a new endpoint for this
      setBids(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch bids");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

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

  // Filter bids where user has placed a bid
  const myBids = bids.filter((bid) => bid.User && bid.User.email === auth?.user?.email);

  return (
    <div className="space-y-6">
      <h1 className="text-cyan-400 text-3xl font-bold mb-6">My Bid History</h1>

      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {myBids.length === 0 ? (
        <div className="bg-gray-900 p-8 rounded-xl border border-gray-800 text-center">
          <p className="text-gray-400 text-lg">
            You haven't placed any bids yet
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {myBids.map((bid) => (
            <div
              key={bid.id}
              className="bg-gray-900 p-6 rounded-xl border border-gray-800"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-cyan-400 mb-2">
                    {bid.Diamond?.name || "Unknown Diamond"}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Base Price: ${bid.Diamond?.basePrice || 0}
                  </p>
                  <p className="text-gray-400 text-sm">
                    Your Current Bid:{" "}
                    <span className="text-yellow-400 font-bold">
                      ${bid.bidAmount || 0}
                    </span>
                  </p>
                  <p className="text-gray-400 text-sm">
                    Start Time: {formatDate(bid.startTime)}
                  </p>
                  <p className="text-gray-400 text-sm">
                    End Time: {formatDate(bid.endTime)}
                  </p>
                </div>
                <button
                  onClick={() => viewHistory(bid.id)}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-6 py-3 rounded transition"
                >
                  View Edit History
                </button>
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
                Bid Edit History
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
              <p className="text-gray-400">No edit history available</p>
            ) : (
              <div className="space-y-2">
                {bidHistory.map((history: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-4 bg-gray-800 rounded border border-gray-700"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-300">
                          Changed from{" "}
                          <span className="text-red-400 font-semibold">
                            ${history.oldAmount}
                          </span>{" "}
                          to{" "}
                          <span className="text-green-400 font-semibold">
                            ${history.newAmount}
                          </span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatDate(history.createdAt)}
                        </p>
                      </div>
                      <div className="text-green-400 text-xs font-semibold">
                        +${(history.newAmount - history.oldAmount).toFixed(2)}
                      </div>
                    </div>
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
