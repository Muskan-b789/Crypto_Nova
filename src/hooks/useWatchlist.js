import { useState, useEffect } from "react";

const STORAGE_KEY = "cryptoNovaWatchlist";

// This hook manages the user's watchlist and keeps it saved in localStorage,
// so the list is still there after the user closes and reopens the browser.
const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState([]);

  // Load the saved watchlist once, when the app first starts
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setWatchlist(JSON.parse(saved));
    }
  }, []);

  // Every time the watchlist changes, save it to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  // Add a coin to the watchlist (avoid duplicates)
  const addToWatchlist = (coin) => {
    setWatchlist((prev) => {
      const alreadyAdded = prev.some((c) => c.id === coin.id);
      if (alreadyAdded) return prev;
      return [...prev, coin];
    });
  };

  // Remove a coin from the watchlist by its id
  const removeFromWatchlist = (coinId) => {
    setWatchlist((prev) => prev.filter((c) => c.id !== coinId));
  };

  // Check if a coin is already in the watchlist
  const isInWatchlist = (coinId) => watchlist.some((c) => c.id === coinId);

  return { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist };
};

export default useWatchlist;
