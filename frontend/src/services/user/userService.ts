import ApiService from "../configs/ApiService";

export const getUsers = async () => {
  const res = await ApiService.get("/admin/users");
  return res.data;
};

export const createUser = async (data: { name: string; email: string; password: string; role: string }) => {
  const res = await ApiService.post("/admin/create-user", data);
  return res.data;
};

export const toggleUser = async (id: number) => {
  const res = await ApiService.patch(`/admin/toggle-status/${id}`);
  return res.data;
};

export const updateUser = async (id: number, data: { name?: string; email?: string; role?: string }) => {
  const res = await ApiService.put(`/admin/users/${id}`, data);
  return res.data;
};

export const deleteUser = async (id: number) => {
  const res = await ApiService.delete(`/admin/users/${id}`);
  return res.data;
};
