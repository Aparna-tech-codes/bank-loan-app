import axios from "axios";


export const submitLoan = async (data: any) => {
  const res = await axios.post("http://localhost:3001/loan/apply", data);
  return res.data;
};