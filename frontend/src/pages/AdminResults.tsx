import { useEffect, useState } from "react";
import { getBids } from "../services/bid/bidService";
import { declareWinner } from "../services/result/resultService";
import { getMyResults } from "../services/result/resultService";

export default function AdminResults() {
  const [bids, setBids] = useState<any[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async () => {
    try {
      const [bidsData, resultsData] = await Promise.all([
        getBids(),
        getMyResults(),
      ]);
      setBids(bidsData);
      setResults(resultsData);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeclareWinner = async (bidId: number) => {
    if (!window.confirm("Are you sure you want to declare the winner for this bid?")) {
      return;
    }

    try {
      setError("");
      setSuccess("");
      await declareWinner(bidId);

      setSuccess("Winner declared successfully!");
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to declare winner");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const canDeclareResult = (bid: any) => {
    const now = new Date();
    const endTime = new Date(bid.endTime);
    return now >= endTime && bid.status === "Closed" && !results.find((r) => r.bidId === bid.id);
  };

  const getBidStatus = (bid: any) => {
    const now = new Date();
    const startTime = new Date(bid.startTime);
    const endTime = new Date(bid.endTime);

    if (now < startTime) return "Draft";
    if (now >= startTime && now <= endTime) return "Active";
    return "Closed";
  };

  return (
    <div className="space-y-6">
      <h1 className="text-yellow-400 text-3xl font-bold mb-6">
        Auction Results
      </h1>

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

      {/* Bids Ready for Declaration */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          Bids Ready for Result Declaration
        </h2>

        {bids.filter((bid) => canDeclareResult(bid)).length === 0 ? (
          <p className="text-gray-400">No bids ready for declaration</p>
        ) : (
          <div className="space-y-4">
            {bids
              .filter((bid) => canDeclareResult(bid))
              .map((bid) => (
                <div
                  key={bid.id}
                  className="p-4 bg-gray-800 rounded-lg border border-gray-700"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold">
                        {bid.Diamond?.name || "Unknown Diamond"}
                      </h3>
                      <p className="text-gray-400 text-sm mt-1">
                        Base Price: ${bid.Diamond?.basePrice || 0}
                      </p>
                      <p className="text-gray-400 text-sm">
                        Highest Bid:{" "}
                        <span className="text-yellow-400 font-bold">
                          ${bid.bidAmount || 0}
                        </span>
                      </p>
                      {bid.User && (
                        <p className="text-gray-400 text-sm">
                          Current Bidder: {bid.User.name} ({bid.User.email})
                        </p>
                      )}
                      <p className="text-gray-400 text-sm">
                        End Time: {formatDate(bid.endTime)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeclareWinner(bid.id)}
                      className="bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-2 rounded transition"
                    >
                      Declare Winner
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Declared Results */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          Declared Results
        </h2>

        {results.length === 0 ? (
          <p className="text-gray-400">No results declared yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-800">
                <tr>
                  <th className="p-3 text-left">Diamond</th>
                  <th className="p-3 text-left">Winner</th>
                  <th className="p-3 text-left">Winning Amount</th>
                  <th className="p-3 text-left">Declared At</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result: any) => (
                  <tr
                    key={result.id}
                    className="border-t border-gray-800 hover:bg-gray-800/50"
                  >
                    <td className="p-3">
                      {result.Bid?.Diamond?.name || "N/A"}
                    </td>
                    <td className="p-3">
                      {result.Bid?.User?.name || "N/A"} (
                      {result.Bid?.User?.email || "N/A"})
                    </td>
                    <td className="p-3 font-semibold text-green-400">
                      ${result.winningAmount || 0}
                    </td>
                    <td className="p-3 text-gray-400">
                      {formatDate(result.declaredAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* All Bids Overview */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          All Bids Overview
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-800">
              <tr>
                <th className="p-3 text-left">Diamond</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Highest Bid</th>
                <th className="p-3 text-left">Bidder</th>
                <th className="p-3 text-left">End Time</th>
                <th className="p-3 text-left">Result</th>
              </tr>
            </thead>
            <tbody>
              {bids.map((bid) => {
                const result = results.find((r) => r.bidId === bid.id);
                const status = getBidStatus(bid);
                return (
                  <tr
                    key={bid.id}
                    className="border-t border-gray-800 hover:bg-gray-800/50"
                  >
                    <td className="p-3">{bid.Diamond?.name || "N/A"}</td>
                    <td className="p-3">
                      <span
                        className={`font-semibold ${
                          status === "Active"
                            ? "text-green-400"
                            : status === "Closed"
                            ? "text-red-400"
                            : "text-yellow-400"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-yellow-400">
                      ${bid.bidAmount || 0}
                    </td>
                    <td className="p-3">
                      {bid.User ? `${bid.User.name}` : "No bidder"}
                    </td>
                    <td className="p-3 text-gray-400">
                      {formatDate(bid.endTime)}
                    </td>
                    <td className="p-3">
                      {result ? (
                        <span className="text-green-400 font-semibold">
                          Declared
                        </span>
                      ) : canDeclareResult(bid) ? (
                        <span className="text-yellow-400">Ready</span>
                      ) : (
                        <span className="text-gray-400">Pending</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
