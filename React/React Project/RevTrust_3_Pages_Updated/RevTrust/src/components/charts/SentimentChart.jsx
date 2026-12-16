
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

const defaultData = [
  { name: "Positive", value: 65 },
  { name: "Neutral", value: 20 },
  { name: "Negative", value: 15 }
];

const COLORS = ["#159B73", "#4778D8", "#DC5264"];

const SentimentChart = ({ data = defaultData }) => {
  return (
    <div className="bg-white rounded-2xl border border-[#E8E0F5] p-5 shadow-sm">
      <h3 className="text-base font-bold text-[#20133D]">
        Sentiment Distribution
      </h3>

      <p className="text-xs text-[#958BA8] mt-1">
        Review sentiment breakdown
      </p>

      <div className="w-full h-72 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={4}
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend verticalAlign="bottom" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SentimentChart;
