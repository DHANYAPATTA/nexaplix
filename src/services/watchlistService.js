const API_URL = "http://localhost:8080/watchlist";

export const addToWatchlist = async (movie) => {

  try {

    const response = await fetch(`${API_URL}/add`, {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(movie),
    });

    const data = await response.text();

    return data;

  } catch (error) {

    console.error(error);

    return "Server Error";
  }
};

export const getWatchlist = async (email) => {

  try {

    const response = await fetch(
      `http://localhost:8080/watchlist/${email}`
    );

    const data = await response.json();

    return data;

  } catch (error) {

    console.error(error);

    return [];
  }
};