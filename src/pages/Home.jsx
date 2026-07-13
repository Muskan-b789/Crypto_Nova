import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiTrendingUp } from "react-icons/fi";
import { getCoinsMarket, getGlobalStats } from "../services/api";
import CoinCard from "../components/CoinCard";
import GlobalStats from "../components/GlobalStats";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

const Home = () => {
  const [coins, setCoins] = useState([]);
  const [globalData, setGlobalData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch everything the Home page needs when it first loads
  useEffect(() => {
    const fetchHomeData = async () => {
      setLoading(true);
      setError(null);
      try {
        // We fetch top 50 coins sorted by market cap, then split them
        // into "trending", "top gainers" and "top losers" ourselves.
        const [marketData, global] = await Promise.all([
          getCoinsMarket({ page: 1, perPage: 50 }),
          getGlobalStats(),
        ]);
        setCoins(marketData);
        setGlobalData(global.data);
      } catch (err) {
        console.error(err);
        setError("We couldn't load market data right now. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  // Top 4 coins by market cap = "trending" section on the home page
  const trending = coins.slice(0, 4);

  // Sort a copy of the coins by 24h % change to find gainers/losers
  const sortedByChange = [...coins].sort(
    (a, b) => (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0)
  );
  const topGainers = sortedByChange.slice(0, 4);
  const topLosers = sortedByChange.slice(-4).reverse();

  return (
    <div>
      {/* ---------- Hero Section ---------- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-20 text-center">
        <div className="inline-flex items-center gap-2 glass-card px-4 py-1.5 mb-6 text-xs text-primaryLight">
          <FiTrendingUp /> Live prices updated in real time
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight mb-6">
          Track the crypto market <br />
          <span className="text-primary">like a pro.</span>
        </h1>
        <p className="text-white/60 max-w-xl mx-auto mb-8">
          Crypto Nova gives you clean, real-time cryptocurrency prices, trends,
          and market stats — all in one modern dashboard.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link to="/markets" className="btn-primary flex items-center gap-2">
            Explore Markets <FiArrowRight />
          </Link>
          <Link to="/watchlist" className="btn-outline">
            My Watchlist
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {loading && <Loader rows={4} />}
        {error && <ErrorMessage message={error} />}

        {!loading && !error && (
          <>
            {/* ---------- Global Market Stats ---------- */}
            <section className="mb-16">
              <h2 className="section-title">Global Market Stats</h2>
              <GlobalStats data={globalData} />
            </section>

            {/* ---------- Trending Coins ---------- */}
            <section className="mb-16">
              <h2 className="section-title">Trending Coins</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {trending.map((coin) => (
                  <CoinCard key={coin.id} coin={coin} />
                ))}
              </div>
            </section>

            {/* ---------- Top Gainers ---------- */}
            <section className="mb-16">
              <h2 className="section-title">Top Gainers (24h)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {topGainers.map((coin) => (
                  <CoinCard key={coin.id} coin={coin} />
                ))}
              </div>
            </section>

            {/* ---------- Top Losers ---------- */}
            <section className="mb-16">
              <h2 className="section-title">Top Losers (24h)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {topLosers.map((coin) => (
                  <CoinCard key={coin.id} coin={coin} />
                ))}
              </div>
            </section>
          </>
        )}

        {/* ---------- CTA Section ---------- */}
        <section className="glass-card text-center py-14 px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Never miss a market move again.
          </h2>
          <p className="text-white/60 mb-6 max-w-lg mx-auto">
            Build your personal watchlist and keep an eye on the coins that
            matter most to you.
          </p>
          <Link to="/watchlist" className="btn-primary inline-flex items-center gap-2">
            Start Your Watchlist <FiArrowRight />
          </Link>
        </section>
      </div>
    </div>
  );
};

export default Home;
