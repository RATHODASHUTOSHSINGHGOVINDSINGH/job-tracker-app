const StatsGrid = ({ jobs = [] }) => {
  const stats = {
    Applied: jobs.filter(j => j.status === "Applied").length,
    Interview: jobs.filter(j => j.status === "Interview").length,
    Offer: jobs.filter(j => j.status === "Offer").length,
    Rejected: jobs.filter(j => j.status === "Rejected").length,
  };

  return (
    <div className="p-6 space-y-2">
      <h2 className="text-center font-bold">📊 Overview</h2>
      <div className="flex justify-around mx-auto max-w-4xl p-4 gap-4 shadow bg-white rounded-lg">
        {Object.entries(stats).map(([label, count]) => (
          <div key={label} className="text-center">
            <p className="font-medium text-gray-600">{label}</p>
            <p className="text-xl font-bold">{count}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default StatsGrid