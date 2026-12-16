
import { useNavigate } from "react-router-dom";
import {
  Package,
  MessageSquare,
  AlertTriangle,
  Copy,
  ArrowUpRight,
  ShieldCheck,
  Clock,
  Activity,
  Zap
} from "lucide-react";

const Overview = () => {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Products Analysed",
      value: "24",
      change: "+12%",
      icon: Package,
      color: "bg-[#EADCFB]",
      iconColor: "text-[#5B2C9F]"
    },
    {
      title: "Reviews Analysed",
      value: "3,840",
      change: "+18%",
      icon: MessageSquare,
      color: "bg-[#DFE9FF]",
      iconColor: "text-blue-600"
    },
    {
      title: "Suspicious Reviews",
      value: "286",
      change: "7.4% of reviews",
      icon: AlertTriangle,
      color: "bg-[#FFE2E4]",
      iconColor: "text-red-500"
    },
    {
      title: "Duplicate Matches",
      value: "142",
      change: "Across datasets",
      icon: Copy,
      color: "bg-[#DDF5EE]",
      iconColor: "text-green-600"
    }
  ];

  const activities = [
    {
      name: "Wireless Headphones",
      marketplace: "Amazon",
      reviews: "450 reviews",
      status: "Completed",
      time: "10 minutes ago"
    },
    {
      name: "Smart Watch",
      marketplace: "Flipkart",
      reviews: "320 reviews",
      status: "Completed",
      time: "1 hour ago"
    },
    {
      name: "Bluetooth Speaker",
      marketplace: "Amazon",
      reviews: "210 reviews",
      status: "Processing",
      time: "2 hours ago"
    }
  ];

  return (
    <div className="space-y-7">

      {/* Welcome */}
      <section className="bg-gradient-to-r from-[#32145F] to-[#7950B8] rounded-3xl p-7 md:p-9 text-white relative overflow-hidden">

        <div className="relative z-10 max-w-xl">
          <p className="text-purple-200 text-sm mb-3">
            MONDAY, YOUR REVIEW INTELLIGENCE
          </p>

          <h1 className="text-3xl md:text-4xl font-bold">
            Welcome to RevTrust!
          </h1>

          <p className="text-purple-100 mt-3 leading-relaxed">
            Monitor product reviews, discover suspicious
            patterns and make smarter decisions with RevTrust.
          </p>

          <button
            onClick={() => navigate("/customer/product-analyzer")}
            className="mt-6 bg-white text-[#5B2C9F] px-5 py-3 rounded-xl font-semibold text-sm hover:bg-purple-100 transition"
          >
            Analyse a Product <ArrowUpRight size={17} className="inline ml-2" />
          </button>
        </div>

        <ShieldCheck
          size={180}
          className="absolute right-10 bottom-[-25px] text-white/10 hidden md:block"
        />
      </section>

      {/* Statistics */}
      <section>
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-xl font-bold text-[#20133D]">
              Your Overview
            </h2>
            <p className="text-sm text-[#958BA8] mt-1">
              Summary of your review analysis activities
            </p>
          </div>

          <span className="text-xs text-[#6F6485] bg-white px-3 py-2 rounded-lg">
            Demo data
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className={`${stat.color} rounded-2xl p-5 transition hover:-translate-y-1`}
              >
                <div className="flex justify-between items-center">
                  <div className="bg-white/70 p-3 rounded-xl">
                    <Icon size={22} className={stat.iconColor} />
                  </div>

                  <ArrowUpRight size={18} className={stat.iconColor} />
                </div>

                <h3 className="text-3xl font-bold text-[#20133D] mt-5">
                  {stat.value}
                </h3>

                <p className="text-sm font-medium text-[#6F6485] mt-1">
                  {stat.title}
                </p>

                <p className="text-xs text-[#6F6485] mt-3">
                  {stat.change}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Intelligence brief and marketplaces */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-[#EDE5FF] p-3 rounded-xl">
              <Zap className="text-[#5B2C9F]" />
            </div>

            <div>
              <h2 className="font-bold text-[#20133D]">
                Review Intelligence Brief
              </h2>
              <p className="text-xs text-[#958BA8]">
                Automated rule-based insights
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-[#F6F4FF] rounded-xl p-4">
              <p className="text-sm font-semibold text-[#32145F]">
                <AlertTriangle size={16} className="inline mr-2" />
                Suspicious activity detected
              </p>
              <p className="text-sm text-[#6F6485] mt-2">
                Several reviews contain repetitive wording and
                unusual rating patterns.
              </p>
            </div>

            <div className="bg-[#EFFAF6] rounded-xl p-4">
              <p className="text-sm font-semibold text-green-700">
                <ShieldCheck size={16} className="inline mr-2" />
                Duplicate review patterns
              </p>
              <p className="text-sm text-[#6F6485] mt-2">
                Similar review text was identified across
                imported review datasets.
              </p>
            </div>
          </div>

          <p className="text-xs text-[#958BA8] mt-4">
            These are demo insights, not verified fraud findings.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-[#20133D] mb-5">
            Marketplace Activity
          </h2>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-sm">Amazon</span>
                <span className="text-sm text-[#5B2C9F]">2,340</span>
              </div>

              <div className="h-2 bg-[#EDE5FF] rounded-full">
                <div className="h-2 bg-[#5B2C9F] rounded-full w-[75%]"></div>
              </div>

              <p className="text-xs text-[#958BA8] mt-2">
                Reviews imported
              </p>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-sm">Flipkart</span>
                <span className="text-sm text-blue-600">1,500</span>
              </div>

              <div className="h-2 bg-[#DFE9FF] rounded-full">
                <div className="h-2 bg-blue-500 rounded-full w-[48%]"></div>
              </div>

              <p className="text-xs text-[#958BA8] mt-2">
                Reviews imported
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* Recent Activity */}
      <section className="bg-white rounded-2xl p-6 shadow-sm">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="font-bold text-[#20133D] text-lg">
              Recent Analysis Activity
            </h2>
            <p className="text-xs text-[#958BA8] mt-1">
              Your latest product review analysis
            </p>
          </div>

          <Activity className="text-[#5B2C9F]" />
        </div>

        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.name}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-50 pb-4 last:border-0"
            >
              <div>
                <h3 className="font-semibold text-sm text-[#20133D]">
                  {activity.name}
                </h3>
                <p className="text-xs text-[#958BA8] mt-1">
                  {activity.marketplace} · {activity.reviews}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className={`text-xs px-3 py-1.5 rounded-full ${
                  activity.status === "Completed"
                    ? "bg-green-100 text-green-700"
                    : "bg-orange-100 text-orange-700"
                }`}>
                  {activity.status}
                </span>

                <span className="text-xs text-[#958BA8]">
                  <Clock size={13} className="inline mr-1" />
                  {activity.time}
                </span>
              </div>
            </div>
          ))}
        </div>

      </section>

    </div>
  );
};

export default Overview;
