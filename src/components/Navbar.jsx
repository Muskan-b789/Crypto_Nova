import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { RiCoinLine } from "react-icons/ri";
import SearchBar from "./SearchBar";

// The links shown in the navbar. Keeping them in an array avoids repeating JSX.
const navLinks = [
  { name: "Home", path: "/" },
  { name: "Markets", path: "/markets" },
  { name: "Watchlist", path: "/watchlist" },
  { name: "About", path: "/about" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Style helper for active vs inactive nav links
  const linkClass = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive ? "text-primaryLight font-semibold" : "text-white/70 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
      <nav className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 py-4">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 shrink-0">
          <RiCoinLine className="text-primary text-2xl" />
          <span className="text-xl font-extrabold tracking-tight">
            Crypto<span className="text-primary">Nova</span>
          </span>
        </NavLink>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClass}>
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Search bar (desktop) */}
        <div className="hidden md:block">
          <SearchBar />
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-2xl text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-4 border-t border-white/10 pt-4">
          <SearchBar />
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={linkClass}
              onClick={() => setMobileOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
