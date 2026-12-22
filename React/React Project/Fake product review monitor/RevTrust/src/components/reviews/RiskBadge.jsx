
const RiskBadge = ({ score }) => {
  let level = "Low";
  let styles = "bg-[#DDF5EE] text-[#159B73]";

  if (score >= 60) {
    level = "High";
    styles = "bg-[#FFE2E4] text-[#DC5264]";
  } else if (score >= 30) {
    level = "Medium";
    styles = "bg-[#FFE9D9] text-[#E88B32]";
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${styles}`}>
      {level} Risk · {score}
    </span>
  );
};

export default RiskBadge;
