import { RiCoinLine } from "react-icons/ri";
import { FiTrendingUp, FiStar, FiSearch, FiSmartphone } from "react-icons/fi";

const features = [
  {
    icon: <FiTrendingUp />,
    title: "Live Market Data",
    text: "Real-time prices, market caps, and trends powered by the CoinGecko API.",
  },
  {
    icon: <FiStar />,
    title: "Personal Watchlist",
    text: "Save your favorite coins and track them anytime, saved right on your device.",
  },
  {
    icon: <FiSearch />,
    title: "Instant Search",
    text: "Find any cryptocurrency in seconds with live search suggestions.",
  },
  {
    icon: <FiSmartphone />,
    title: "Fully Responsive",
    text: "A clean dashboard experience on desktop, tablet, and mobile alike.",
  },
];

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
      <div className="flex justify-center mb-4">
        <RiCoinLine className="text-primary text-5xl" />
      </div>
      <h1 className="text-4xl font-extrabold mb-4">
        About Crypto<span className="text-primary">Nova</span>
      </h1>
      <p className="text-white/60 max-w-2xl mx-auto mb-12">
        Crypto Nova is a simple, modern dashboard built for anyone who wants to
        follow the cryptocurrency market without the clutter. Whether you're a
        curious beginner or a daily trader, Crypto Nova gives you clean market
        data, live prices, and the tools to track the coins that matter to you
        — all wrapped in a fast, distraction-free dark interface.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
        {features.map((feature) => (
          <div key={feature.title} className="glass-card p-6">
            <div className="text-primary text-2xl mb-3">{feature.icon}</div>
            <h3 className="font-semibold mb-1">{feature.title}</h3>
            <p className="text-white/50 text-sm">{feature.text}</p>
          </div>
        ))}
      </div>

      <p className="text-white/30 text-xs mt-12">
        Market data provided by CoinGecko. Crypto Nova is an independent
        project and is not affiliated with CoinGecko.
      </p>
    </div>
  );
};

export default About;
