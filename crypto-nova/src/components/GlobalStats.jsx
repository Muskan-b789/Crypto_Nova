import { formatCompact, formatPercent } from "../utils/formatters";
import { FiTrendingUp, FiGlobe, FiPieChart, FiActivity } from "react-icons/fi";

// Displays a row of global crypto market stats (market cap, volume, BTC dominance, coin count)
const GlobalStats = ({ data }) => {
  if (!data) return null;

  const { total_market_cap, total_volume, market_cap_percentage, active_cryptocurrencies } =
    data;

  const stats = [
    {
      label: "Total Market Cap",
      value: formatCompact(total_market_cap?.usd),
      icon: <FiGlobe />,
    },
    {
      label: "24h Trading Volume",
      value: formatCompact(total_volume?.usd),
      icon: <FiActivity />,
    },
    {
      label: "BTC Dominance",
      value: formatPercent(market_cap_percentage?.btc),
      icon: <FiPieChart />,
    },
    {
      label: "Active Cryptocurrencies",
      value: active_cryptocurrencies?.toLocaleString(),
      icon: <FiTrendingUp />,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="glass-card p-5 flex flex-col gap-2">
          <div className="text-primary text-xl">{stat.icon}</div>
          <p className="text-white/50 text-xs uppercase tracking-wide">{stat.label}</p>
          <p className="text-lg font-bold">{stat.value}</p>
        </div>
      ))}
    </div>
  );
};

export default GlobalStats;
