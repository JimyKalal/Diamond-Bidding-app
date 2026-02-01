import ApiService from "../configs/ApiService";

export const declareWinner = async (bidId: number) => {
  const res = await ApiService.post("/results/declare", { bidId });
  return res.data;
};


export const getMyResults = async () => {
  const res = await ApiService.get("/results/my-results");
  return res.data;
};
