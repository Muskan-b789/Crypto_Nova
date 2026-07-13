import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Simple Previous / Next pagination used on the Markets page
const Pagination = ({ page, onPageChange, hasNextPage = true }) => {
  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="btn-outline flex items-center gap-1 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <FiChevronLeft /> Prev
      </button>

      <span className="text-white/70 font-medium">Page {page}</span>

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={!hasNextPage}
        className="btn-outline flex items-center gap-1 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        Next <FiChevronRight />
      </button>
    </div>
  );
};

export default Pagination;
