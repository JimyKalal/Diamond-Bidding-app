import ApiService from "../configs/ApiService";

// Admin endpoints
export const getBids = async () => {
  const res = await ApiService.get("/admin/all-bids");
  return res.data;
};

export const createBid = async (data: { diamondId: number; baseBidPrice: number; startTime: string; endTime: string }) => {
  const res = await ApiService.post("/admin/create-bid", data);
  return res.data;
};

export const getLiveBids = async () => {
  const res = await ApiService.get("/admin/live-bids");
  return res.data;
};

export const updateBid = async (id: number, data: { diamondId?: number; baseBidPrice?: number; startTime?: string; endTime?: string }) => {
  const res = await ApiService.put(`/admin/bids/${id}`, data);
  return res.data;
};

export const deleteBid = async (id: number) => {
  const res = await ApiService.delete(`/admin/bids/${id}`);
  return res.data;
};

// User endpoints
export const getActiveBids = async () => {
  const res = await ApiService.get("/bids/active");
  return res.data;
};

export const placeBid = async (data: { bidId: number; bidAmount: number }) => {
  const res = await ApiService.post("/bids/place", data);
  return res.data;
};
