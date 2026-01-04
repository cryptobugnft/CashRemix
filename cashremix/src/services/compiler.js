import axios from "axios";

export async function compileCash(source) {
  try {
    const res = await axios.post("/api/compile", { source });
    return res.data;
  } catch (e) {
    console.error("Compile failed:", e.response?.data || e.message);
    throw e;
  }
}
