import { FiArrowUp, FiArrowDown } from "react-icons/fi";
import { formatPercent } from "../utils/formatters";

// Small reusable badge that shows a % change in green (up) or red (down)
const PriceChange = ({ value }) => {
  if (value === null || value === undefined) {
    return <span className="text-white/40">N/A</span>;
  }

  const isPositive = value >= 0;

  return (
    <span
      className={`inline-flex items-center gap-1 font-medium ${
        isPositive ? "text-green" : "text-red"
      }`}
    >
      {isPositive ? <FiArrowUp size={14} /> : <FiArrowDown size={14} />}
      {formatPercent(Math.abs(value))}
    </span>
  );
};

export default PriceChange;
