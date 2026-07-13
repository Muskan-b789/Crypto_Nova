import { LineChart, Line, ResponsiveContainer } from "recharts";


const Sparkline = ({ prices = [], isPositive = true }) => {
  if (!prices || prices.length === 0) {
    return <span className="text-white/30 text-xs">N/A</span>;
  }


  const chartData = prices.map((price, index) => ({ index, price }));

  return (
    <div className="w-28 h-10">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <Line
            type="monotone"
            dataKey="price"
            stroke={isPositive ? "#22c55e" : "#f43f5e"}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Sparkline;
