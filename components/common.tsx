export const API_BASE = process.env.NEXT_PUBLIC_API_URL;

// 👉 Podcast Widget API
export const getPodcastWidget = async () => {
  try {
    const res = await fetch(`${API_BASE}/api/general/podcast-widget`, {
      method: "GET",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch podcast widget");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Podcast Widget API Error:", error);
    return null;
  }
};
