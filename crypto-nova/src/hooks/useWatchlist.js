import { useState, useEffect } from "react";

const STORAGE_KEY = "cryptoNovaWatchlist";


const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState([]);

 
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setWatchlist(JSON.parse(saved));
    }
  }, []);


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
  }, [watchlist]);


  const addToWatchlist = (coin) => {
    setWatchlist((prev) => {
      const alreadyAdded = prev.some((c) => c.id === coin.id);
      if (alreadyAdded) return prev;
      return [...prev, coin];
    });
  };


  const removeFromWatchlist = (coinId) => {
    setWatchlist((prev) => prev.filter((c) => c.id !== coinId));
  };

 
  const isInWatchlist = (coinId) => watchlist.some((c) => c.id === coinId);

  return { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist };
};

export default useWatchlist;
