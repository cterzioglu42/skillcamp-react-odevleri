import axios from "axios";

const BASE = "https://jsonplaceholder.typicode.com";

export default async function getData(userId) {
  const { data: user } = await axios.get(`${BASE}/users/${userId}`);
  const { data: posts } = await axios.get(`${BASE}/posts?userId=${userId}`);
  return { ...user, posts };
}
