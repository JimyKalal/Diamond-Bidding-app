import ApiService from "../configs/ApiService";

export const loginUser = async (data: {
  email: string;
  password: string;
}) => {
  const res = await ApiService.post("/auth/login", data);
  return res.data;
};
