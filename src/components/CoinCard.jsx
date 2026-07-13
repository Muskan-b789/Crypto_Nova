import { Link } from "react-router-dom";
import { formatPrice } from "../utils/formatters";
import PriceChange from "./PriceChange";

// A small card showing one coin's image, name, price, and % change.
// Used in the Home page grids (Trending / Top Gainers / Top Losers).
const CoinCard = ({ coin }) => {
  return (
    <Link
      to={`/coin/${coin.id}`}
      className="glass-card p-4 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-300"
    >
      <div className="flex items-center gap-3">
        <img src={coin.image} alt={coin.name} className="w-9 h-9 rounded-full" />
        <div className="min-w-0">
          <p className="font-semibold truncate">{coin.name}</p>
          <p className="text-white/40 text-xs uppercase">{coin.symbol}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="font-bold">{formatPrice(coin.current_price)}</span>
        <PriceChange value={coin.price_change_percentage_24h} />
      </div>
    </Link>
  );
};

export default CoinCard;
