import React from 'react'
import editIcon from './Assets/edit.svg'

const TaskItem = ({task}) => {
  return (
      <div className="flex items-center bg-white rounded-xl p-4 shadow-sm">

      {/* Checkbox */}
      <div
        className={`w-6 h-6 rounded-full border-2 mr-4
          ${task.completed
            ? "bg-purple-500 border-purple-500"
            : "border-purple-400"}
        `}
      ></div>

      {/* Task info */}
      <div className="flex-1">
        <p
          className={`font-medium ${
            task.completed && "line-through text-gray-400"
          }`}
        >
          {task.title}
        </p>

        {/* Category */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
          <span className={`w-3 h-3 rounded ${task.category.color}`}></span>
          {task.category.name}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 text-gray-400">
        <img src={editIcon} className="w-4 h-4 cursor-pointer" />
        <img src={deleteIcon} className="w-4 h-4 cursor-pointer" />
      </div>

    </div>
  )
}

export default TaskItem
