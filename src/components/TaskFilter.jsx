import React from 'react'

const TaskFilter = ({currentFilter, onFilterChange, taskCounts}) => {
  return (
    <div className='flex gap-2 justify-center my-6'>
      <button 
        onClick={() => onFilterChange("all")}
        className={`px-4 py-2 rounded-full text-sm font-medium transition duration-200 ${currentFilter === "all" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
        All ({taskCounts.all})
      </button>

      <button 
        onClick={() => onFilterChange("completed")}
        className={`px-4 py-2 rounded-full text-sm font-medium transition duration-200 ${currentFilter === "completed" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
        Completed ({taskCounts.completed})
      </button>

      <button 
        onClick={() => onFilterChange("pending")}
        className={`px-4 py-2 rounded-full text-sm font-medium transition duration-200 ${currentFilter === "pending" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
        Pending ({taskCounts.pending})
      </button>
    </div>
  )
}

export default TaskFilter