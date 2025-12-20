import React, { useState } from 'react';

const EditTask = ({ task, categories, onClose, onSave }) => {
  const [category, setcategory] = useState(task.category);
  const [title, settitle] = useState(task.title);

  const handleSave = () => {
    if (!title || !category) return;
    onSave({ ...task, title, category });
    onClose();
  };

  return (
    // Backdrop
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      
      {/* Modal Card */}
      <div className="bg-white rounded-2xl p-6 w-full max-w-[400px] shadow-xl flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-gray-800 text-center">
          Edit task
        </h2>

        {/* Task Title Input */}
        <div>
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Task Name</label>
          <input
            value={title}
            onChange={(e) => settitle(e.target.value)}
            className="w-full text-black border border-gray-200 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="What needs to be done?"
          />
        </div>

        {/* Category Selection */}
        <div>
          <label className="text-xs text-black font-semibold text-gray-400 uppercase tracking-wider">Category</label>
          <select
            value={category}
            onChange={(e) => setcategory(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 mt-1 bg-white text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-2">
          <button 
            onClick={onClose} 
            className="flex-1 px-4 py-2.5 bg-purple-500 text-white rounded-xl font-medium hover:bg-purple-600 transition shadow-md shadow-purple-200"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave} 
            className="flex-1 px-4 py-2.5 bg-purple-500 text-white rounded-xl font-medium hover:bg-purple-600 transition shadow-md shadow-purple-200"
          >
            Save
          </button>
        </div>
      </div>

    </div>
  );
};

export default EditTask;