import { useState } from "react";
import ScheduleTable from "../ui/ScheduleTable";

export default function ScheduleSection({
  title,
  subtitle,
  backgroundImg,
  glassColor = "bg-slate-900/60",
  data = [],
}) {
  const [filter, setFilter] = useState("All");

  const filters = ["All", "HIIT", "Yoga", "Strength"];

  const filteredData =
    filter === "All"
      ? data
      : data.filter((item) => item.type === filter);

  return (
    <section
      className="relative w-full py-20 text-white"
      style={{
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center">
          {title}
        </h2>

        <p className="text-center text-gray-400 mt-4">
          {subtitle}
        </p>

        {/* Filters */}
        <div className="flex justify-center gap-4 mt-8 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full transition ${
                filter === f
                  ? "bg-lime-400 text-black"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="mt-10">
          <ScheduleTable data={filteredData} glassColor={glassColor} />
        </div>

      </div>
    </section>
  );
}