import ApiService from "../configs/ApiService";

export const getDiamonds = async () => {
  const res = await ApiService.get("/admin/diamonds");
  return res.data;
};

export const createDiamond = async (data: any) => {
  // Backend only accepts name and basePrice
  const payload = {
    name: data.name,
    basePrice: data.basePrice,
  };
  const res = await ApiService.post("/admin/create-diamond", payload);
  return res.data;
};

export const updateDiamond = async (id: number, data: { name?: string; basePrice?: number }) => {
  const payload = {
    name: data.name,
    basePrice: data.basePrice,
  };
  const res = await ApiService.put(`/admin/diamonds/${id}`, payload);
  return res.data;
};

export const deleteDiamond = async (id: number) => {
  const res = await ApiService.delete(`/admin/diamonds/${id}`);
  return res.data;
};
