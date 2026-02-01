import { useEffect, useState } from "react";
import { getMyResults } from "../services/result/resultService";
import { useSelector } from "react-redux";

export default function UserResults() {
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState("");
  const auth = useSelector((state: any) => state.auth);

  const fetchData = async () => {
    try {
      const data = await getMyResults();
      setResults(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch results");
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  // Filter results where user is the winner
  const myWins = results.filter(
    (result) =>
      result.Bid?.User?.email === auth?.user?.email ||
      result.winnerUserId === auth?.user?.id
  );

  // Get all results to show win/lose status
  const allResults = results.map((result) => {
    const isWinner =
      result.Bid?.User?.email === auth?.user?.email ||
      result.winnerUserId === auth?.user?.id;
    return { ...result, isWinner };
  });

  return (
    <div className="space-y-6">
      <h1 className="text-cyan-400 text-3xl font-bold mb-6">My Results</h1>

      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Wins Summary */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-cyan-400">
          Your Wins
        </h2>
        {myWins.length === 0 ? (
          <p className="text-gray-400">You haven't won any bids yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myWins.map((result) => (
              <div
                key={result.id}
                className="p-4 bg-green-900/20 border-2 border-green-500 rounded-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-green-400">
                    {result.Bid?.Diamond?.name || "Unknown Diamond"}
                  </h3>
                  <span className="bg-green-500 text-black text-xs font-bold px-2 py-1 rounded">
                    WINNER
                  </span>
                </div>
                <p className="text-gray-300 text-sm">
                  Winning Amount:{" "}
                  <span className="text-green-400 font-bold text-lg">
                    ${result.winningAmount || 0}
                  </span>
                </p>
                <p className="text-gray-400 text-xs mt-2">
                  Declared: {formatDate(result.declaredAt)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* All Results */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-cyan-400">
          All Declared Results
        </h2>
        {allResults.length === 0 ? (
          <p className="text-gray-400">No results declared yet</p>
        ) : (
          <div className="space-y-4">
            {allResults.map((result) => (
              <div
                key={result.id}
                className={`p-4 rounded-lg border ${
                  result.isWinner
                    ? "bg-green-900/20 border-green-500"
                    : "bg-gray-800 border-gray-700"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold">
                        {result.Bid?.Diamond?.name || "Unknown Diamond"}
                      </h3>
                      {result.isWinner && (
                        <span className="bg-green-500 text-black text-xs font-bold px-2 py-1 rounded">
                          YOU WON
                        </span>
                      )}
                      {!result.isWinner && (
                        <span className="bg-red-500 text-black text-xs font-bold px-2 py-1 rounded">
                          YOU LOST
                        </span>
                      )}
                    </div>
                    <p className="text-gray-400 text-sm">
                      Winner: {result.Bid?.User?.name || "N/A"} (
                      {result.Bid?.User?.email || "N/A"})
                    </p>
                    <p className="text-gray-400 text-sm">
                      Winning Amount:{" "}
                      <span
                        className={`font-bold ${
                          result.isWinner ? "text-green-400" : "text-yellow-400"
                        }`}
                      >
                        ${result.winningAmount || 0}
                      </span>
                    </p>
                    <p className="text-gray-500 text-xs mt-2">
                      Declared: {formatDate(result.declaredAt)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
