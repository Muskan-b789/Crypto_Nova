import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import { searchCoins } from "../services/api";
import useDebounce from "../hooks/useDebounce";

// A search bar that shows live results in a dropdown as the user types.
const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const wrapperRef = useRef(null);

  // Wait 400ms after typing stops before searching (avoids spamming the API)
  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    const fetchResults = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        return;
      }
      try {
        const data = await searchCoins(debouncedQuery);
        // Only keep the first 6 coin results for a clean dropdown
        setResults(data.coins?.slice(0, 6) || []);
      } catch (error) {
        console.error("Search failed:", error);
        setResults([]);
      }
    };
    fetchResults();
  }, [debouncedQuery]);

  // Close the dropdown when clicking outside of it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectCoin = (coinId) => {
    setQuery("");
    setResults([]);
    setShowDropdown(false);
    navigate(`/coin/${coinId}`);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-xs">
      <div className="flex items-center gap-2 bg-surface/80 border border-white/10 rounded-xl px-3 py-2 focus-within:border-primary transition-colors">
        <FiSearch className="text-white/50" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          placeholder="Search coins..."
          className="bg-transparent outline-none text-sm w-full placeholder:text-white/40"
        />
        {query && (
          <button onClick={() => setQuery("")} aria-label="Clear search">
            <FiX className="text-white/50 hover:text-white" />
          </button>
        )}
      </div>

      {/* Dropdown with live search results */}
      {showDropdown && query && (
        <div className="absolute mt-2 w-full glass-card p-2 z-50 max-h-80 overflow-y-auto">
          {results.length === 0 ? (
            <p className="text-white/40 text-sm text-center py-3">No coins found</p>
          ) : (
            results.map((coin) => (
              <button
                key={coin.id}
                onClick={() => handleSelectCoin(coin.id)}
                className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-primary/10 transition-colors text-left"
              >
                <img src={coin.thumb} alt={coin.name} className="w-6 h-6 rounded-full" />
                <span className="text-sm">{coin.name}</span>
                <span className="text-xs text-white/40 uppercase ml-auto">
                  {coin.symbol}
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
