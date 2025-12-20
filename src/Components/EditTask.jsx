import React from 'react'
import {useState} from 'react'

const EditTask = ({task,categories,onClose,onSave}) => {
    const[category,setcategory]=useState(task.category);
    const[title,settitle]=useState(task.title);
    const handleSave = () => {
    if (!title || !category) return;
    onSave({ ...task, title, category });
    onClose();
  };



  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
         <div className="bg-white rounded-xl p-6 w-[350px]">
        <h2 className="text-lg font-semibold text-center mb-4">
          Edit task
        </h2>

        <input
          value={title}
          onChange={(e) => settitle(e.target.value)}
          className="w-full text-black border rounded px-3 py-2 mb-4"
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
            onClick={handleSave}
            className="px-4 py-2 border border-green-500 text-green-500 rounded"
          >
            Add
          </button>
        </div>
          
       </div>
    </div>
  )
}

export default EditTask
