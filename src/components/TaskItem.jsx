import React from 'react'
import { CheckCheck, Circle } from 'lucide-react'

const TaskItem = ({ task, onToggleComplete, onDeleteTask }) => {
  const formattedDate = new Date(task.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "Asia/Dhaka"
  });
  return (
    <div className='p-6'>
      <div className='bg-white shadow  p-4 border border-gray-200 rounded flex justify-between'>
        {/* <div>
        
         <p className={`text-lg font-bold ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
           Task Title -- {task.title}
         </p> 
         <p className="text-sm text-gray-500">Category: {task.category}</p>
         <p className="text-sm text-gray-500">Priority: {task.priority}</p>
         <p className="text-sm text-gray-500">Status: {task.completed ? "Completed" : "Pending"}</p>
      </div> */}

        <div className="flex items-center gap-3">

          <button onClick={() => onToggleComplete(task.id)} className="focus:outline-none">
            {task.completed ? (
              <CheckCheck className="text-green-500 h-6 w-6" />
            ) : (
              <Circle className="text-gray-400 h-6 w-6" />
            )}
          </button>
          <div className='flex-1'>
            <h3 className={`text-base font-medium ${task.completed ? "line-through text-gray-400" : "text-gray-800"}`}>
              {task.title}
            </h3>
            <div className='flex flex-wrap gap-2 mt-2 text-xs text-gray-500'>
              <span className='bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full'>
                {task.category}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${task.priority === "High"
                  ? "bg-red-100 text-red-600"
                  : task.priority === "Medium"
                    ? "bg-yellow-100 text-yellow-600"
                    : "bg-green-100 text-green-600"
                }`}>
                {task.priority} Priority
              </span>
              <span className='bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full'>
                {formattedDate}
              </span>
            </div>
          </div>



          <button onClick={() => onDeleteTask(task.id)} className="p-3 py-1.5 bg-red-100 text-red-600 text-sm font-medium rounded-lg hover:bg-red-600 hover:text-white transition duration-200">
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskItem
