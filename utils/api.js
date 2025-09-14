// utils/api.js
const API_BASE_URL = "http://localhost:5000"; // adjust if your backend runs elsewhere

export async function apiRequest(url, { method = "GET", body = null } = {}) {
  try {
    const res = await fetch(`${API_BASE_URL}${url}`, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : null,
    });

    if (!res.ok) {
      const contentType = res.headers.get("content-type");
      let error = { message: "Unknown error" };

      if (contentType && contentType.includes("application/json")) {
        error = await res.json();
      } else {
        error.message = await res.text();
      }

      throw new Error(error.message || "API error");
    }

    return await res.json();
  } catch (err) {
    console.error("Fetch failed:", err);
    throw err;
  }
}
