import { useState } from "react";

const Dashboard = () => {
  const [filter, setFilter] = useState("all");

  return (
    <main className="flex-1 bg-[#f7f7f7] p-10">

      {/* Header */}
      {/* 1. Change justify-between to justify-center */}
    <div className="flex items-center mb-8">

  {/* Left spacer */}
  <div className="flex-1"></div>

  {/* Center title */}
  <h1 className="text-2xl font-semibold text-gray-800 text-center">
    All your tasks
  </h1>

  {/* Right filters */}
  <div className="flex-1 flex justify-end">
    <div className="flex bg-white rounded-lg shadow-sm overflow-hidden">
      <FilterButton
        label="All"
        active={filter === "all"}
        onClick={() => setFilter("all")}
      />
      <FilterButton
        label="Done"
        active={filter === "done"}
        onClick={() => setFilter("done")}
      />
      <FilterButton
        label="Not done"
        active={filter === "pending"}
        onClick={() => setFilter("pending")}
      />
    </div>
  </div>

</div>


      {/* Task list comes next */}

    </main>
  );
};

export default Dashboard;

/* -------- Filter Button -------- */

const FilterButton = ({ label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-2 text-sm font-medium transition-colors
        ${active
          ? "bg-purple-500 text-white"
          : "text-gray-600 hover:bg-gray-100"
        }
      `}
    >
      {label}
    </button>
  );
};
