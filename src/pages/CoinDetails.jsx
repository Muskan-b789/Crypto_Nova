import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { FiStar, FiGlobe, FiGithub, FiCompass } from "react-icons/fi";
import { getCoinDetails, getCoinMarketChart } from "../services/api";
import { formatPrice, formatCompact, formatNumber } from "../utils/formatters";
import PriceChange from "../components/PriceChange";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import useWatchlist from "../hooks/useWatchlist";

// The chart time range options the user can switch between
const RANGES = [
  { label: "7D", days: 7 },
  { label: "30D", days: 30 },
  { label: "90D", days: 90 },
];

const CoinDetails = () => {
  const { coinId } = useParams();
  const [coin, setCoin] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [selectedRange, setSelectedRange] = useState(7);
  const [loading, setLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(true);
  const [error, setError] = useState(null);

  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();

  // Fetch the main coin details whenever the coinId in the URL changes
  useEffect(() => {
    const fetchCoin = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getCoinDetails(coinId);
        setCoin(data);
      } catch (err) {
        console.error(err);
        setError("We couldn't find details for this coin. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchCoin();
  }, [coinId]);

  // Fetch chart data whenever the coin or selected time range changes
  useEffect(() => {
    const fetchChart = async () => {
      setChartLoading(true);
      try {
        const data = await getCoinMarketChart(coinId, selectedRange);
        // CoinGecko returns [timestamp, price] pairs - convert to chart-friendly objects
        const formatted = data.prices.map(([timestamp, price]) => ({
          date: new Date(timestamp).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          }),
          price,
        }));
        setChartData(formatted);
      } catch (err) {
        console.error("Chart fetch failed:", err);
        setChartData([]);
      } finally {
        setChartLoading(false);
      }
    };
    fetchChart();
  }, [coinId, selectedRange]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <Loader rows={6} />
      </div>
    );
  }

  if (error || !coin) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <ErrorMessage message={error} />
      </div>
    );
  }

  const marketData = coin.market_data;
  const inWatchlist = isInWatchlist(coin.id);

  const handleWatchlistToggle = () => {
    if (inWatchlist) {
      removeFromWatchlist(coin.id);
    } else {
      addToWatchlist({
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        image: coin.image?.large,
        current_price: marketData?.current_price?.usd,
      });
    }
  };

  // Simple key/value stat card used in the "Stats" grid below
  const StatCard = ({ label, value }) => (
    <div className="glass-card p-4">
      <p className="text-white/40 text-xs uppercase mb-1">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* ---------- Header ---------- */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <img src={coin.image?.large} alt={coin.name} className="w-14 h-14 rounded-full" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              {coin.name}{" "}
              <span className="text-white/40 text-lg uppercase">{coin.symbol}</span>
            </h1>
            <p className="text-white/50 text-sm">Rank #{coin.market_cap_rank}</p>
          </div>
        </div>

        <button
          onClick={handleWatchlistToggle}
          className={inWatchlist ? "btn-outline flex items-center gap-2" : "btn-primary flex items-center gap-2"}
        >
          <FiStar className={inWatchlist ? "fill-current" : ""} />
          {inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
        </button>
      </div>

      {/* ---------- Price ---------- */}
      <div className="glass-card p-6 mb-8 flex flex-wrap items-center gap-4 justify-between">
        <div>
          <p className="text-3xl font-extrabold">{formatPrice(marketData?.current_price?.usd)}</p>
          <PriceChange value={marketData?.price_change_percentage_24h} />
        </div>
      </div>

      {/* ---------- Price Chart ---------- */}
      <div className="glass-card p-6 mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">Price Chart</h2>
          <div className="flex gap-2">
            {RANGES.map((range) => (
              <button
                key={range.days}
                onClick={() => setSelectedRange(range.days)}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  selectedRange === range.days
                    ? "bg-primary text-white"
                    : "bg-surfaceLight text-white/50 hover:text-white"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {chartLoading ? (
          <Loader rows={1} />
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="date" stroke="#ffffff40" fontSize={12} minTickGap={30} />
                <YAxis
                  stroke="#ffffff40"
                  fontSize={12}
                  domain={["auto", "auto"]}
                  tickFormatter={(value) => `$${value.toLocaleString()}`}
                  width={80}
                />
                <Tooltip
                  contentStyle={{ background: "#120c1f", border: "1px solid #a855f733" }}
                  formatter={(value) => formatPrice(value)}
                />
                <Line type="monotone" dataKey="price" stroke="#a855f7" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* ---------- Key Stats ---------- */}
      <h2 className="section-title">Market Stats</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        <StatCard label="Market Cap" value={formatCompact(marketData?.market_cap?.usd)} />
        <StatCard label="Circulating Supply" value={formatNumber(marketData?.circulating_supply)} />
        <StatCard label="Total Supply" value={formatNumber(marketData?.total_supply)} />
        <StatCard label="Max Supply" value={formatNumber(marketData?.max_supply)} />
        <StatCard label="All-Time High" value={formatPrice(marketData?.ath?.usd)} />
        <StatCard label="All-Time Low" value={formatPrice(marketData?.atl?.usd)} />
      </div>

      {/* ---------- Description ---------- */}
      {coin.description?.en && (
        <div className="mb-10">
          <h2 className="section-title">About {coin.name}</h2>
          <div
            className="glass-card p-6 text-white/70 text-sm leading-relaxed [&_a]:text-primaryLight"
            // CoinGecko descriptions come as safe HTML text from their own API
            dangerouslySetInnerHTML={{
              __html: coin.description.en.split(". ").slice(0, 4).join(". ") + ".",
            }}
          />
        </div>
      )}

      {/* ---------- External Links ---------- */}
      <div>
        <h2 className="section-title">Links</h2>
        <div className="flex flex-wrap gap-3">
          {coin.links?.homepage?.[0] && (
            <a
              href={coin.links.homepage[0]}
              target="_blank"
              rel="noreferrer"
              className="btn-outline flex items-center gap-2 text-sm"
            >
              <FiGlobe /> Official Website
            </a>
          )}
          {coin.links?.blockchain_site?.[0] && (
            <a
              href={coin.links.blockchain_site[0]}
              target="_blank"
              rel="noreferrer"
              className="btn-outline flex items-center gap-2 text-sm"
            >
              <FiCompass /> Blockchain Explorer
            </a>
          )}
          {coin.links?.repos_url?.github?.[0] && (
            <a
              href={coin.links.repos_url.github[0]}
              target="_blank"
              rel="noreferrer"
              className="btn-outline flex items-center gap-2 text-sm"
            >
              <FiGithub /> GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoinDetails;
