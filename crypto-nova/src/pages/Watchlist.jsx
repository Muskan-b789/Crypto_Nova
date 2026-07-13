import { Link } from "react-router-dom";
import { FiTrash2, FiArrowRight } from "react-icons/fi";
import useWatchlist from "../hooks/useWatchlist";
import { formatPrice } from "../utils/formatters";
import EmptyState from "../components/EmptyState";

const Watchlist = () => {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold mb-1">My Watchlist</h1>
      <p className="text-white/50 text-sm mb-8">
        Coins you're keeping an eye on. Saved automatically on this device.
      </p>

      {watchlist.length === 0 ? (
        <EmptyState
          title="Your watchlist is empty"
          subtitle="Add coins from the Markets page or a coin's details page to see them here."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {watchlist.map((coin) => (
            <div key={coin.id} className="glass-card p-4 flex items-center justify-between gap-3">
              <Link to={`/coin/${coin.id}`} className="flex items-center gap-3 min-w-0">
                <img src={coin.image} alt={coin.name} className="w-10 h-10 rounded-full" />
                <div className="min-w-0">
                  <p className="font-semibold truncate">{coin.name}</p>
                  <p className="text-white/40 text-xs uppercase">{coin.symbol}</p>
                </div>
              </Link>

              <div className="flex items-center gap-3 shrink-0">
                <span className="font-medium">{formatPrice(coin.current_price)}</span>
                <button
                  onClick={() => removeFromWatchlist(coin.id)}
                  aria-label={`Remove ${coin.name} from watchlist`}
                  className="text-white/40 hover:text-red transition-colors"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {watchlist.length === 0 && (
        <div className="text-center mt-8">
          <Link to="/markets" className="btn-primary inline-flex items-center gap-2">
            Browse Markets <FiArrowRight />
          </Link>
        </div>
      )}
    </div>
  );
};

export default Watchlist;
