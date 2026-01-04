import axios from "axios";

const API = "https://api.cauldron.quest/v1";

export async function getUtxos(address) {
  const res = await axios.get(`${API}/utxos/${address}`);
  return res.data;
}

export async function getToken(category) {
  const res = await axios.get(`${API}/tokens/${category}`);
  return res.data;
}
