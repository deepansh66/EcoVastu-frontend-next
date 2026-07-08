const API_URL = process.env.NEXT_PUBLIC_API_URL;

console.log("================================");
console.log("API FILE LOADED");
console.log("API_URL =", API_URL);
console.log("================================");

export async function api(endpoint, options = {}) {
  console.log("Calling:", `${API_URL}${endpoint}`);

  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    credentials: "include",
    ...options,
  });

  const text = await response.text();

  let data;

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(text);
  }

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
}