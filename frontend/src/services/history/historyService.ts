import ApiService from "../configs/ApiService";

export const getBidHistory = async (bidId: number) => {
  const res = await ApiService.get(`/history/${bidId}`);
  return res.data;
};
