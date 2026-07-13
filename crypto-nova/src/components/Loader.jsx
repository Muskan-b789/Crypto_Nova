// A simple animated "skeleton" loader shown while data is being fetched.
// `rows` controls how many skeleton bars to show.
const Loader = ({ rows = 5 }) => {
  return (
    <div className="w-full space-y-4 animate-pulse">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="h-16 w-full rounded-xl bg-surfaceLight/60 border border-white/5"
        />
      ))}
    </div>
  );
};

export default Loader;
