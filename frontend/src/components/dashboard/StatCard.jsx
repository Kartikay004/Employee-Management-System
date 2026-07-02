function StatCard({ title, value, icon, color }) {
  return (
    <div
      className={`rounded-xl shadow-lg p-6 text-white ${color}`}
    >
      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-lg">
            {title}
          </h2>

          <h1 className="text-4xl font-bold mt-2">
            {value}
          </h1>

        </div>

        <div className="text-5xl">
          {icon}
        </div>

      </div>
    </div>
  );
}

export default StatCard;