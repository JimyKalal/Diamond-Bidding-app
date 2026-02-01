import { useEffect, useState } from "react";
import {
  getDiamonds,
  createDiamond,
  updateDiamond,
  deleteDiamond,
} from "../services/diamond/diamondService";

export default function AdminDiamonds() {
  const [diamonds, setDiamonds] = useState<any[]>([]);
  const [form, setForm] = useState({
    name: "",
    basePrice: 0,
  });
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async () => {
    try {
      const data = await getDiamonds();
      setDiamonds(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch diamonds");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const submit = async () => {
    if (!form.name || !form.basePrice) {
      setError("Please fill all fields");
      return;
    }

    try {
      setError("");
      setSuccess("");
      if (editId) {
        await updateDiamond(editId, form);
        setSuccess("Diamond updated successfully!");
      } else {
        await createDiamond(form);
        setSuccess("Diamond created successfully!");
      }
      setForm({ name: "", basePrice: 0 });
      setEditId(null);
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to save diamond");
    }
  };

  const handleEdit = (diamond: any) => {
    setForm({
      name: diamond.name,
      basePrice: diamond.basePrice,
    });
    setEditId(diamond.id);
  };

  const handleCancel = () => {
    setForm({ name: "", basePrice: 0 });
    setEditId(null);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this diamond? This will fail if the diamond has associated bids.")) {
      return;
    }

    try {
      await deleteDiamond(id);
      setSuccess("Diamond deleted successfully!");
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete diamond");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-yellow-400 text-3xl font-bold mb-6">Diamond Management</h1>

      {/* Create/Edit Form */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          {editId ? "Edit Diamond" : "Create New Diamond"}
        </h2>
        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-3">{success}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Diamond Name"
            className="p-3 bg-gray-800 border border-gray-700 rounded text-white"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="number"
            placeholder="Base Price ($)"
            className="p-3 bg-gray-800 border border-gray-700 rounded text-white"
            value={form.basePrice || ""}
            onChange={(e) =>
              setForm({ ...form, basePrice: Number(e.target.value) })
            }
            min="0"
            step="0.01"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={submit}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded transition"
          >
            {editId ? "Update" : "Create"}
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

      {/* Diamonds Table */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          All Diamonds
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-800">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Base Price</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {diamonds.map((d) => (
                <tr
                  key={d.id}
                  className="border-t border-gray-800 hover:bg-gray-800/50"
                >
                  <td className="p-3 font-semibold">{d.name}</td>
                  <td className="p-3 font-semibold text-yellow-400">
                    ${d.basePrice}
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(d)}
                        className="bg-cyan-500 hover:bg-cyan-600 text-white px-3 py-1 rounded text-sm transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(d.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
