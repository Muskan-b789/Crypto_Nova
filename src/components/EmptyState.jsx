import { FiInbox } from "react-icons/fi";

// Shown when there is simply no data to display (e.g. empty watchlist, no search results)
const EmptyState = ({ title = "Nothing here yet", subtitle = "" }) => {
  return (
    <div className="glass-card flex flex-col items-center text-center gap-2 p-10 my-6">
      <FiInbox className="text-primary text-4xl mb-2" />
      <p className="text-lg font-semibold text-white">{title}</p>
      {subtitle && <p className="text-white/50 text-sm">{subtitle}</p>}
    </div>
  );
};

export default EmptyState;
