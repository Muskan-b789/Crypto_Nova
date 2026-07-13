import { useState, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import { getCoinsMarket } from "../services/api";
import CoinTable from "../components/CoinTable";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import Pagination from "../components/Pagination";
import useWatchlist from "../hooks/useWatchlist";
import useDebounce from "../hooks/useDebounce";

const PER_PAGE = 20;

const Markets = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "market_cap", direction: "desc" });

  const debouncedSearch = useDebounce(search, 300);
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();

  // Fetch a page of coins whenever the page number changes
  useEffect(() => {
    const fetchCoins = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getCoinsMarket({ page, perPage: PER_PAGE });
        setCoins(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load the market list. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, [page]);

  // Add or remove a coin from the watchlist
  const handleToggleWatchlist = (coin) => {
    if (isInWatchlist(coin.id)) {
      removeFromWatchlist(coin.id);
    } else {
      addToWatchlist({
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        image: coin.image,
        current_price: coin.current_price,
      });
    }
  };

  // Handle clicking a sortable column header
  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        // Clicking the same column again flips the direction
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "desc" };
    });
  };

  // Filter by search text (matches name or symbol)
  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // Sort the filtered list based on the current sortConfig
  const sortedCoins = [...filteredCoins].sort((a, b) => {
    const valueA = a[sortConfig.key] ?? 0;
    const valueB = b[sortConfig.key] ?? 0;
    if (sortConfig.direction === "asc") return valueA - valueB;
    return valueB - valueA;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-1">Markets</h1>
          <p className="text-white/50 text-sm">
            Live prices for the top cryptocurrencies by market cap.
          </p>
        </div>

        {/* Search box that filters the current page of coins */}
        <div className="flex items-center gap-2 bg-surface/80 border border-white/10 rounded-xl px-3 py-2 w-full sm:w-72">
          <FiSearch className="text-white/50" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by name or symbol..."
            className="bg-transparent outline-none text-sm w-full placeholder:text-white/40"
          />
        </div>
      </div>

      {loading && <Loader rows={8} />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <>
          <CoinTable
            coins={sortedCoins}
            sortConfig={sortConfig}
            onSort={handleSort}
            isInWatchlist={isInWatchlist}
            onToggleWatchlist={handleToggleWatchlist}
          />
          <Pagination page={page} onPageChange={setPage} hasNextPage={coins.length === PER_PAGE} />
        </>
      )}
    </div>
  );
};

export default Markets;
