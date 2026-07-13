import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Markets from "./pages/Markets";
import CoinDetails from "./pages/CoinDetails";
import Watchlist from "./pages/Watchlist";
import About from "./pages/About";

// A tiny fallback page shown for any URL that doesn't match a route
const NotFound = () => (
  <div className="max-w-3xl mx-auto px-6 py-24 text-center">
    <h1 className="text-5xl font-extrabold text-primary mb-4">404</h1>
    <p className="text-white/60 mb-6">Sorry, this page doesn't exist.</p>
    <Link to="/" className="btn-primary">
      Go Back Home
    </Link>
  </div>
);

// The main App component - defines the overall page layout and routes.
// Navbar and Footer are shared across every page; only the middle part changes.
const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/markets" element={<Markets />} />
          <Route path="/coin/:coinId" element={<CoinDetails />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
