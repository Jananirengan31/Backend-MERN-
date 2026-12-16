
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const defaultData = [
  { rating: "1 Star", reviews: 12 },
  { rating: "2 Stars", reviews: 18 },
  { rating: "3 Stars", reviews: 35 },
  { rating: "4 Stars", reviews: 65 },
  { rating: "5 Stars", reviews: 90 }
];

const RatingChart = ({ data = defaultData }) => {
  return (
    <div className="bg-white rounded-2xl border border-[#E8E0F5] p-5 shadow-sm">
      <h3 className="text-base font-bold text-[#20133D]">
        Rating Distribution
      </h3>

      <p className="text-xs text-[#958BA8] mt-1">
        Number of reviews by star rating
      </p>

      <div className="w-full h-72 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8E0F5" />

            <XAxis
              dataKey="rating"
              tick={{ fill: "#6F6485", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: "#958BA8", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Bar
              dataKey="reviews"
              fill="#8B5CF6"
              radius={[7, 7, 0, 0]}
              barSize={35}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RatingChart;
