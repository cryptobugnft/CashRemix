import axios from "axios";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { source } = req.body;
  if (!source) return res.status(400).json({ error: "No source provided" });

  try {
    const response = await axios.post(
      "https://playground.cashscript.org/api/compile",
      { code: source },
      { headers: { "Content-Type": "application/json" } }
    );

    res.status(200).json(response.data); // artifact JSON
  } catch (err) {
    console.error("Compiler error:", err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data?.error || err.message });
  }
}
