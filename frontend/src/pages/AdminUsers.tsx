import { useEffect, useState } from "react";
import { getUsers, toggleUser, createUser, updateUser, deleteUser } from "../services/user/userService";

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateUser = async () => {
    if (!form.name || !form.email || (!form.password && !editId)) {
      setError("Please fill all required fields");
      return;
    }

    try {
      setError("");
      setSuccess("");
      if (editId) {
        await updateUser(editId, {
          name: form.name,
          email: form.email,
          role: form.role,
        });
        setSuccess("User updated successfully!");
      } else {
        await createUser(form);
        setSuccess("User created successfully!");
      }
      setForm({ name: "", email: "", password: "", role: "USER" });
      setEditId(null);
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to save user");
    }
  };

  const handleEdit = (user: any) => {
    setForm({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
    });
    setEditId(user.id);
  };

  const handleCancel = () => {
    setForm({ name: "", email: "", password: "", role: "USER" });
    setEditId(null);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      return;
    }

    try {
      await deleteUser(id);
      setSuccess("User deleted successfully!");
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete user");
    }
  };

  const handleToggleUser = async (id: number) => {
    try {
      await toggleUser(id);
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to toggle user status");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-yellow-400 text-3xl font-bold mb-6">User Management</h1>

      {/* Create User Form */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          {editId ? "Edit User" : "Create New User"}
        </h2>
        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-3">{success}</p>}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <input
            type="text"
            placeholder="Name"
            className="p-3 bg-gray-800 border border-gray-700 rounded text-white"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            className="p-3 bg-gray-800 border border-gray-700 rounded text-white"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder={editId ? "Password (leave empty to keep current)" : "Password"}
            className="p-3 bg-gray-800 border border-gray-700 rounded text-white"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <select
            className="p-3 bg-gray-800 border border-gray-700 rounded text-white"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleCreateUser}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded transition"
          >
            {editId ? "Update User" : "Create User"}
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

      {/* Users Table */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          All Users
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-800">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Role</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-t border-gray-800 hover:bg-gray-800/50"
                >
                  <td className="p-3">{user.name}</td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        user.role === "ADMIN"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-cyan-500/20 text-cyan-400"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        user.isActive
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {user.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(user)}
                        className="bg-cyan-500 hover:bg-cyan-600 text-white px-3 py-1 rounded text-sm transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleToggleUser(user.id)}
                        className={`px-3 py-1 rounded text-sm transition ${
                          user.isActive
                            ? "bg-red-600 hover:bg-red-700 text-white"
                            : "bg-green-600 hover:bg-green-700 text-white"
                        }`}
                      >
                        {user.isActive ? "Deactivate" : "Activate"}
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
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
