import { useState } from "react";
import AddTask from "./AddTask";
import EditTask from "./EditTask";

import edit from "./Assets/edit.svg"
import erase from "./Assets/erase.svg"
const Dashboard = ({categories}) => {
  const [filter, setFilter] = useState("all"); 
  const [showAddModal, setShowAddModal] = useState(false);
    const [tasks, setTasks] = useState([]);
    const [editTask, setEditTask] = useState(null);
      // ✅ ADD TASK HANDLER
  const handleAddTask = (title, category) => {
    setTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        title,
        category,
        done: false,
      },
    ]);
  };
  const filteredTasks = tasks.filter(task => {
  if (filter === "done") return task.done;
  if (filter === "pending") return !task.done;
  return true;
});
const handleToggleTask = (id) => {
  setTasks(tasks.map(task => task.id === id ? { ...task, done: !task.done } : task));
};
const handleDeleteTask = (id) => {
  setTasks(prev => prev.filter(task => task.id !== id));
};

//handle updated task
const handleUpdateTask = (updatedTask) => {
  setTasks(prevTasks =>
    prevTasks.map(task => {
      if (task.id === updatedTask.id) {
        return updatedTask;
      } else {
        return task;
      }
    })
  );
};


//to get category color from sidebar
const getCategoryColor = (categoryName) => {
  const cat = categories.find(c => c.name === categoryName);
  return cat ? cat.colors : "bg-gray-300";
};

  return (
    <main className="flex-1 bg-[#f7f7f7] p-10">

      {/* Header */}
      {/* 1. Change justify-between to justify-center */}
   

  {/* Left spacer */}
  <div className="flex-1"></div>

  {/* Center title */}
  <h1 className="text-2xl font-semibold text-gray-800 text-center">
    All your tasks
  </h1>

  {/* Right filters */}
  <div className="flex-1 flex mt-[30px] justify-end">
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
   
    {/* TASK LIST WILL COME HERE */} {/* ADD TASK MODAL */} 
    {/* TASK LIST */}
<div className="mt-6 space-y-3">
  {filteredTasks.length === 0 && (
    <p className="text-center text-gray-400 text-sm">
      No tasks yet
    </p>
  )}

  {filteredTasks.map((task) => (
  <div
    key={task.id}
    className="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm border border-gray-100 group"
  >
    {/* 1. STATUS CIRCLE (The Checkbox) */}
    <button 
      onClick={() => handleToggleTask(task.id)} 
      className={`w-6 h-6 rounded-full border-2 flex-shrink-0 transition-colors ${
        task.done ? "bg-purple-500 border-purple-500" : "border-purple-300"
      }`}
    />

    {/* 2. TASK TEXT & CATEGORY */}
    <div className="flex-1">
      <h3 className={`font-medium ${task.done ? "line-through text-gray-400" : "text-gray-700"}`}>
        {task.title}
      </h3>
      <div className="flex items-center gap-2 mt-1">
        <span className={`w-2 h-2 rounded-full ${getCategoryColor(task.category)}`}></span> {/* Category Dot */}
        <span className="text-xs text-gray-400">{task.category}</span>
      </div>
    </div>

   {/* 3. ACTION ICONS (Edit & Delete) */}
<div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition">
  {/* EDIT */}
  <button className="hover:scale-110 transition" onClick={() => setEditTask(task)}>
    <img src={edit} alt="edit" className="w-4 h-4" />
  </button>
     
   
  {/* DELETE */}
  <button
    onClick={() => handleDeleteTask(task.id)}
    className="hover:scale-110 transition"
  >
    <img src={erase} alt="delete" className="w-4 h-4" />
  </button>
</div>

  </div>
))}
 {editTask && (
  <EditTask
    task={editTask}
    categories={categories}
    onSave={handleUpdateTask}
    onClose={() => setEditTask(null)}
  />
)}
 {/* ADD TASK BUTTON */} <button onClick={() => setShowAddModal(true)} 
    className="w-full py-3 rounded-xl border border-gray-300 text-gray-400" > 
    + Add a task 
    </button> 
</div>

    {showAddModal && 
    ( <AddTask 
       categories={categories}   // ✅ PASSED
          onAdd={handleAddTask}     // ✅ PASSED
          onClose={() => setShowAddModal(false)} /> )}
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
