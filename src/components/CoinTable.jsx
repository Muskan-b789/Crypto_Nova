import { Link } from "react-router-dom";
import { FiStar, FiChevronUp, FiChevronDown } from "react-icons/fi";
import { formatPrice, formatCompact } from "../utils/formatters";
import PriceChange from "./PriceChange";
import Sparkline from "./Sparkline";
import EmptyState from "./EmptyState";

// A reusable table for showing a list of coins with sorting + watchlist buttons.
// `sortConfig` and `onSort` are passed in from the parent page (Markets.jsx)
const CoinTable = ({ coins, sortConfig, onSort, isInWatchlist, onToggleWatchlist }) => {
  if (!coins || coins.length === 0) {
    return (
      <EmptyState
        title="No coins found"
        subtitle="Try a different search term or clear your filters."
      />
    );
  }

  // Renders the little up/down arrow next to a sortable column header
  const SortIcon = ({ column }) => {
    if (sortConfig.key !== column) return null;
    return sortConfig.direction === "asc" ? (
      <FiChevronUp className="inline ml-1" />
    ) : (
      <FiChevronDown className="inline ml-1" />
    );
  };

  // A clickable header cell that triggers sorting
  const SortableHeader = ({ column, label, align = "left" }) => (
    <th
      onClick={() => onSort(column)}
      className={`px-4 py-3 cursor-pointer select-none whitespace-nowrap text-${align} hover:text-primaryLight`}
    >
      {label}
      <SortIcon column={column} />
    </th>
  );

  return (
    <div className="glass-card overflow-x-auto">
      <table className="w-full text-sm min-w-[900px]">
        <thead className="text-white/50 border-b border-white/10 text-xs uppercase">
          <tr>
            <th className="px-4 py-3 text-left">#</th>
            <th className="px-4 py-3 text-left">Coin</th>
            <SortableHeader column="current_price" label="Price" align="right" />
            <SortableHeader column="price_change_percentage_24h" label="24h %" align="right" />
            <SortableHeader column="market_cap" label="Market Cap" align="right" />
            <SortableHeader column="total_volume" label="Volume" align="right" />
            <th className="px-4 py-3 text-right">7d Chart</th>
            <th className="px-4 py-3 text-center">Watch</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin) => (
            <tr
              key={coin.id}
              className="border-b border-white/5 hover:bg-primary/5 transition-colors"
            >
              <td className="px-4 py-3 text-white/50">{coin.market_cap_rank}</td>
              <td className="px-4 py-3">
                <Link to={`/coin/${coin.id}`} className="flex items-center gap-3">
                  <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />
                  <div>
                    <p className="font-medium">{coin.name}</p>
                    <p className="text-white/40 text-xs uppercase">{coin.symbol}</p>
                  </div>
                </Link>
              </td>
              <td className="px-4 py-3 text-right font-medium">
                {formatPrice(coin.current_price)}
              </td>
              <td className="px-4 py-3 text-right">
                <PriceChange value={coin.price_change_percentage_24h} />
              </td>
              <td className="px-4 py-3 text-right text-white/70">
                {formatCompact(coin.market_cap)}
              </td>
              <td className="px-4 py-3 text-right text-white/70">
                {formatCompact(coin.total_volume)}
              </td>
              <td className="px-4 py-3">
                <Sparkline
                  prices={coin.sparkline_in_7d?.price}
                  isPositive={coin.price_change_percentage_24h >= 0}
                />
              </td>
              <td className="px-4 py-3 text-center">
                <button
                  onClick={() => onToggleWatchlist(coin)}
                  aria-label="Toggle watchlist"
                  className="text-lg"
                >
                  <FiStar
                    className={
                      isInWatchlist(coin.id)
                        ? "text-primary fill-primary"
                        : "text-white/30 hover:text-primary"
                    }
                  />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CoinTable;
