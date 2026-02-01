import { useEffect, useState } from "react";
import { getBids, createBid, getLiveBids, updateBid, deleteBid } from "../services/bid/bidService";
import { getDiamonds } from "../services/diamond/diamondService";
import { getBidHistory } from "../services/history/historyService";

export default function AdminBids() {
  const [bids, setBids] = useState<any[]>([]);
  const [liveBids, setLiveBids] = useState<any[]>([]);
  const [diamonds, setDiamonds] = useState<any[]>([]);
  const [form, setForm] = useState({
    diamondId: "",
    baseBidPrice: 0,
    startTime: "",
    endTime: "",
  });
  const [editId, setEditId] = useState<number | null>(null);
  const [selectedBid, setSelectedBid] = useState<any>(null);
  const [bidHistory, setBidHistory] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async () => {
    try {
      const [bidsData, liveBidsData, diamondsData] = await Promise.all([
        getBids(),
        getLiveBids(),
        getDiamonds(),
      ]);
       console.log("Diamonds from API:", diamondsData);
      setBids(bidsData);
      setLiveBids(liveBidsData);
      setDiamonds(diamondsData);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch data");
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const submit = async () => {
    if (!form.diamondId || !form.baseBidPrice || !form.startTime || !form.endTime) {
      setError("Please fill all fields");
      return;
    }

    try {
      setError("");
      setSuccess("");
      if (editId) {
        await updateBid(editId, {
          diamondId: Number(form.diamondId),
          baseBidPrice: form.baseBidPrice,
          startTime: new Date(form.startTime).toISOString(),
          endTime: new Date(form.endTime).toISOString(),
        });
        setSuccess("Bid updated successfully!");
      } else {
        await createBid({
          diamondId: Number(form.diamondId),
          baseBidPrice: form.baseBidPrice,
          startTime: new Date(form.startTime).toISOString(),
          endTime: new Date(form.endTime).toISOString(),
        });
        setSuccess("Bid created successfully!");
      }
      setForm({ diamondId: "", baseBidPrice: 0, startTime: "", endTime: "" });
      setEditId(null);
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to save bid");
    }
  };

  const handleEdit = (bid: any) => {
    const now = new Date();
    const bidStartTime = new Date(bid.startTime);

    if (now >= bidStartTime) {
      setError("Cannot edit bid after it has started");
      return;
    }

    setForm({
      diamondId: bid.diamondId.toString(),
      baseBidPrice: bid.bidAmount,
      startTime: new Date(bid.startTime).toISOString().slice(0, 16),
      endTime: new Date(bid.endTime).toISOString().slice(0, 16),
    });
    setEditId(bid.id);
  };

  const handleCancel = () => {
    setForm({ diamondId: "", baseBidPrice: 0, startTime: "", endTime: "" });
    setEditId(null);
  };

  const handleDelete = async (id: number, bid: any) => {
    const now = new Date();
    const bidStartTime = new Date(bid.startTime);

    if (now >= bidStartTime) {
      setError("Cannot delete bid after it has started");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this bid? This action cannot be undone.")) {
      return;
    }

    try {
      await deleteBid(id);
      setSuccess("Bid deleted successfully!");
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete bid");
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

  const getHighestBid = (bidList: any[]) => {
    if (!bidList.length) return null;
    return bidList.reduce((max, bid) =>
      bid.bidAmount > max.bidAmount ? bid : max
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "text-green-400";
      case "Draft":
        return "text-yellow-400";
      case "Closed":
        return "text-red-400";
      default:
        return "text-gray-400";
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-yellow-400 text-3xl font-bold mb-6">Bid Management</h1>

      {/* Create Bid Form */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          {editId ? "Edit Bid" : "Create New Bid"}
        </h2>
        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-3">{success}</p>}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <select
            className="p-3 bg-gray-800 border border-gray-700 rounded text-white"
            value={form.diamondId}
            onChange={(e) => setForm({ ...form, diamondId: e.target.value })}
          >
            <option value="">Select Diamond</option>
            {diamonds.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} - ${d.basePrice}
              </option>
            ))}

          </select>

          <input
            type="number"
            placeholder="Base Bid Price"
            className="p-3 bg-gray-800 border border-gray-700 rounded text-white"
            value={form.baseBidPrice || ""}
            onChange={(e) =>
              setForm({ ...form, baseBidPrice: Number(e.target.value) })
            }
            min="0"
            step="0.01"
          />

          <input
            type="datetime-local"
            className="p-3 bg-gray-800 border border-gray-700 rounded text-white"
            value={form.startTime}
            onChange={(e) => setForm({ ...form, startTime: e.target.value })}
          />

          <input
            type="datetime-local"
            className="p-3 bg-gray-800 border border-gray-700 rounded text-white"
            value={form.endTime}
            onChange={(e) => setForm({ ...form, endTime: e.target.value })}
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={submit}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded transition"
          >
            {editId ? "Update Bid" : "Create Bid"}
          </button>
          {editId && (
            <button
              onClick={handleCancel}
              className="bg-gray-700 hover:bg-gray-600 text-white font-semibold px-6 py-3 rounded transition"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Live Bids Monitoring */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          Live Bid Monitoring
        </h2>

        {liveBids.length === 0 ? (
          <p className="text-gray-400">No live bids available</p>
        ) : (
          <div className="space-y-4">
            {liveBids.map((bid) => {
              const highestBid = getHighestBid([bid]);
              const isHighest = highestBid && highestBid.id === bid.id;

              return (
                <div
                  key={bid.id}
                  className={`p-4 rounded-lg border ${isHighest
                      ? "border-yellow-500 bg-yellow-900/20"
                      : "border-gray-700 bg-gray-800"
                    }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold">
                          {bid.Diamond?.name || "Unknown Diamond"}
                        </h3>
                        {isHighest && (
                          <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
                            HIGHEST BID
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mt-1">
                        Base Price: ${bid.Diamond?.basePrice || 0}
                      </p>
                      <p className="text-gray-400 text-sm">
                        Current Bid:{" "}
                        <span className="text-yellow-400 font-bold">
                          ${bid.bidAmount || 0}
                        </span>
                      </p>
                      {bid.User && (
                        <p className="text-gray-400 text-sm">
                          Bidder: {bid.User.name} ({bid.User.email})
                        </p>
                      )}
                      <p className="text-gray-400 text-sm">
                        Start: {formatDate(bid.startTime)}
                      </p>
                      <p className="text-gray-400 text-sm">
                        End: {formatDate(bid.endTime)}
                      </p>
                    </div>
                    <button
                      onClick={() => viewHistory(bid.id)}
                      className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded transition"
                    >
                      View History
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* All Bids Table */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          All Bids
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-800">
              <tr>
                <th className="p-3 text-left">Diamond</th>
                <th className="p-3 text-left">Base Price</th>
                <th className="p-3 text-left">Current Bid</th>
                <th className="p-3 text-left">Bidder</th>
                <th className="p-3 text-left">Start Time</th>
                <th className="p-3 text-left">End Time</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bids.map((bid) => (
                <tr
                  key={bid.id}
                  className="border-t border-gray-800 hover:bg-gray-800/50"
                >
                  <td className="p-3">{bid.Diamond?.name || "N/A"}</td>
                  <td className="p-3">${bid.Diamond?.basePrice || 0}</td>
                  <td className="p-3 font-semibold text-yellow-400">
                    ${bid.bidAmount || 0}
                  </td>
                  <td className="p-3">
                    {bid.User ? `${bid.User.name}` : "No bidder"}
                  </td>
                  <td className="p-3 text-gray-400">
                    {formatDate(bid.startTime)}
                  </td>
                  <td className="p-3 text-gray-400">
                    {formatDate(bid.endTime)}
                  </td>
                  <td className={`p-3 font-semibold ${getStatusColor(bid.status)}`}>
                    {bid.status}
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      {new Date(bid.startTime) > new Date() && (
                        <>
                          <button
                            onClick={() => handleEdit(bid)}
                            className="bg-cyan-500 hover:bg-cyan-600 text-white px-3 py-1 rounded text-sm transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(bid.id, bid)}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition"
                          >
                            Delete
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => viewHistory(bid.id)}
                        className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-sm transition"
                      >
                        History
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bid History Modal */}
      {selectedBid && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-yellow-400">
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
