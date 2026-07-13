import { Link } from "react-router-dom";
import { RiCoinLine } from "react-icons/ri";
import { FiTwitter, FiGithub, FiLinkedin } from "react-icons/fi";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 mt-20 bg-surface/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo + short description */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <RiCoinLine className="text-primary text-2xl" />
            <span className="text-lg font-extrabold">
              Crypto<span className="text-primary">Nova</span>
            </span>
          </div>
          <p className="text-white/50 text-sm max-w-xs">
            Track live cryptocurrency prices, markets, and trends — all in one
            clean, modern dashboard.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-semibold mb-3 text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/50">
            <li><Link to="/" className="hover:text-primaryLight">Home</Link></li>
            <li><Link to="/markets" className="hover:text-primaryLight">Markets</Link></li>
            <li><Link to="/watchlist" className="hover:text-primaryLight">Watchlist</Link></li>
            <li><Link to="/about" className="hover:text-primaryLight">About</Link></li>
          </ul>
        </div>

        {/* Social icons */}
        <div>
          <h4 className="font-semibold mb-3 text-white">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" aria-label="Twitter" className="text-white/50 hover:text-primary text-xl">
              <FiTwitter />
            </a>
            <a href="#" aria-label="Github" className="text-white/50 hover:text-primary text-xl">
              <FiGithub />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-white/50 hover:text-primary text-xl">
              <FiLinkedin />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-white/30 text-xs py-4 border-t border-white/5">
        © {year} Crypto Nova. All rights reserved. Data provided by CoinGecko.
      </div>
    </footer>
  );
};

export default Footer;
