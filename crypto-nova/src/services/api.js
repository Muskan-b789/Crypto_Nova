import axios from "axios";

const API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;


const api = axios.create({
  baseURL: "https://api.coingecko.com/api/v3",
  headers: {
    "x-cg-demo-api-key": API_KEY,
  },
});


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


export const getCoinMarketChart = async (coinId, days = 7) => {
  const response = await api.get(`/coins/${coinId}/market_chart`, {
    params: {
      vs_currency: "usd",
      days,
    },
  });
  return response.data;
};


export const getTrendingCoins = async () => {
  const response = await api.get("/search/trending");
  return response.data;
};


export const getGlobalStats = async () => {
  const response = await api.get("/global");
  return response.data;
};


export const searchCoins = async (query) => {
  const response = await api.get("/search", {
    params: { query },
  });
  return response.data;
};

export default api;
