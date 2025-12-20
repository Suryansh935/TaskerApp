import React, { useState } from 'react';

const AddTask = ({ onClose, onAdd, categories = [] }) => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const handleAdd = () => {
    if (!title || !category) return;
    onAdd(title, category);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40" 
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative bg-white rounded-xl p-6 w-[350px] shadow-lg z-10">
        <h2 className="text-lg text-black font-semibold text-center mb-4">
          Insert name
        </h2>

          <input
          type="text"
          placeholder="Task name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="
            text-black
            w-full 
            px-3 
            py-2 
            mb-4 
            border 
            border-gray-300 
            rounded-md 
            focus:outline-none 
            focus:ring-2 
            focus:ring-purple-400
          "
        />


        <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="
          w-full 
          px-3 
          py-2 
          mb-6 
          border 
          border-gray-300 
          rounded-md 
          bg-white 
          text-gray-700
          focus:outline-none 
          focus:ring-2 
          focus:ring-purple-400
        "
      >
        <option value="">Select a category</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.name}>
            {cat.name}
          </option>
        ))}
      </select>

       

        <div className="flex justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-blue-500 text-blue-500 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleAdd}
            className="px-4 py-2 border border-green-500 text-green-500 rounded"
          >
            Add
          </button>
        </div>
      </div>

    </div>
  );
};

export default AddTask;
