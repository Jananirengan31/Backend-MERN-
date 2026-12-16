
import { Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const WelcomeBanner = ({ name = "User" }) => {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#32145F] to-[#6840A0] p-6 md:p-8 text-white">
      <div className="relative z-10 max-w-xl">
        <div className="flex items-center gap-2 text-purple-200 text-sm mb-3">
          <Sparkles size={17} />
          <span>Review Intelligence Platform</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold">
          Welcome back, {name}!
        </h2>

        <p className="text-sm text-purple-100 mt-3 leading-6">
          Monitor product reviews, identify suspicious patterns, and
          discover meaningful insights with RevTrust.
        </p>

        <button
          onClick={() => navigate("/customer/product-analyzer")}
          className="mt-6 flex items-center gap-2 bg-white text-[#5B2C9F] px-5 py-3 rounded-xl text-sm font-semibold hover:bg-[#F0EAFE] transition"
        >
          Analyze a Product
          <ArrowRight size={17} />
        </button>
      </div>

      <div className="absolute -right-12 -bottom-24 w-64 h-64 rounded-full border-[35px] border-white/10" />
      <div className="absolute right-20 -top-20 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
    </div>
  );
};

export default WelcomeBanner;
