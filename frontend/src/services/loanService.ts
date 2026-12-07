import axios from "axios";

export const submitLoan = async (data: any) => {
  try {
    console.log("🚀 SUBMITTING LOAN 👉", data);

    const res = await axios.post(
      "http://localhost:3001/loan/apply",
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ LOAN RESPONSE 👉", res.data);

    return res.data;
  } catch (error: any) {
    console.error("❌ API ERROR 👉", error);

    console.error(
      "❌ STATUS 👉",
      error?.response?.status
    );

    console.error(
      "❌ BACKEND RESPONSE 👉",
      error?.response?.data
    );

    console.error(
      "❌ REQUEST SENT 👉",
      error?.config?.data
    );

    throw error;
  }
};