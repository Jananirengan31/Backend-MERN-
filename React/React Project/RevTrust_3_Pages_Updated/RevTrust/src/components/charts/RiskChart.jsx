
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
  { risk: "Low Risk", reviews: 120 },
  { risk: "Medium Risk", reviews: 55 },
  { risk: "High Risk", reviews: 25 }
];

const RiskChart = ({ data = defaultData }) => {
  return (
    <div className="bg-white rounded-2xl border border-[#E8E0F5] p-5 shadow-sm">
      <h3 className="text-base font-bold text-[#20133D]">
        Review Risk Analysis
      </h3>

      <p className="text-xs text-[#958BA8] mt-1">
        Distribution of review risk levels
      </p>

      <div className="w-full h-72 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8E0F5" />

            <XAxis
              dataKey="risk"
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
              radius={[7, 7, 0, 0]}
              barSize={40}
            >
              <Cell fill="#159B73" />
              <Cell fill="#E88B32" />
              <Cell fill="#DC5264" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RiskChart;
