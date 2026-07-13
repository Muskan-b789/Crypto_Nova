import axios from "axios";

// Read the API key from the .env file (never hardcode it in the code)
const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;

// One shared Axios instance for the whole app.
// Every request automatically gets the base URL + the API key header.
const api = axios.create({
  baseURL: "https://api.coingecko.com/api/v3",
  headers: {
    "x-cg-demo-api-key": API_KEY,
  },
});

/**
 * Get a list of coins with market data (price, market cap, 24h change, sparkline...)
 * Used on the Markets page and Home page.
 */
export const getCoinsMarket = async ({
  page = 1,
  perPage = 20,
  order = "market_cap_desc",
} = {}) => {
  const response = await api.get("/coins/markets", {
    params: {
      vs_currency: "usd",
      order,
      per_page: perPage,
      page,
      sparkline: true,
      price_change_percentage: "24h",
    },
  });
  return response.data;
};

/**
 * Get full details for a single coin (used on the Coin Details page)
 */
export const getCoinDetails = async (coinId) => {
  const response = await api.get(`/coins/${coinId}`, {
    params: {
      localization: false,
      tickers: false,
      market_data: true,
      community_data: false,
      developer_data: false,
      sparkline: false,
    },
  });
  return response.data;
};

/**
 * Get historical market chart data for a coin (used for the price charts)
 * days can be 7, 30, or 90
 */
export const getCoinMarketChart = async (coinId, days = 7) => {
  const response = await api.get(`/coins/${coinId}/market_chart`, {
    params: {
      vs_currency: "usd",
      days,
    },
  });
  return response.data;
};

/**
 * Get the coins that are trending right now on CoinGecko
 */
export const getTrendingCoins = async () => {
  const response = await api.get("/search/trending");
  return response.data;
};

/**
 * Get global crypto market stats (total market cap, BTC dominance, etc.)
 */
export const getGlobalStats = async () => {
  const response = await api.get("/global");
  return response.data;
};

/**
 * Live search for coins while the user types
 */
export const searchCoins = async (query) => {
  const response = await api.get("/search", {
    params: { query },
  });
  return response.data;
};

export default api;
