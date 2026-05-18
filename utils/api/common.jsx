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

export const getSuccessfulCasesWidget = async () => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/general/successful-cases-widget`,
      {
        method: "GET",
      },
    );

    if (!res.ok) {
      throw new Error("Failed to fetch successful cases widget");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Successful Cases API Error:", error);
    return null;
  }
};
export const getAngelSliderWidget = async () => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/general/angel-slider-widget`,
      {
        method: "GET",
      },
    );

    if (!res.ok) {
      throw new Error("Failed to fetch angel slider widget");
    }

    return await res.json();
  } catch (error) {
    console.error("Angel Slider API Error:", error);
    return null;
  }
};
export const getNewsWidget = async () => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/general/news-widget`,
      {
        method: "GET",
      },
    );

    if (!res.ok) {
      throw new Error("Failed to fetch news widget");
    }

    return await res.json();
  } catch (error) {
    console.error("News Widget API Error:", error);
    return null;
  }
};
export const getFooterWidget = async () => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/general/footer-widget`,
      {
        method: "GET",
      },
    );

    if (!res.ok) {
      throw new Error("Failed to fetch footer widget");
    }

    return await res.json();
  } catch (error) {
    console.error("Footer Widget API Error:", error);
    return null;
  }
};

export const bookAppointment = async (payload) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/general/appointment-booking`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    if (!res.ok) {
      throw new Error("Failed to book appointment");
    }

    return await res.json();
  } catch (error) {
    console.error("Appointment Booking API Error:", error);
    return null;
  }
};
