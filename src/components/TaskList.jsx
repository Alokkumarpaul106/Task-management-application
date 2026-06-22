import React from 'react'
import TaskItem from './TaskItem'
import { Clipboard } from 'lucide-react'

const TaskList = ({tasks,onToggleComplete,onDeleteTask}) => {
    if (tasks.length===0){
        return(

            <div className='bg-white m-6 border border-gray-300 rounded shadow p-8 text-center'>
             <Clipboard className='mx-auto h-12 w-12 text-gray-400'/>
             <h3 className='mt-2 text-lg font-medium text-gray-900'>No tasks found</h3>
             <p className='mt-1 text-gray-300'>Add a new task to add get started</p>
                
            </div>
          
        )
    }
  return (
    <div className='space-y-1'>
      {tasks.map((task)=>(
        <TaskItem
        key={task.id}
        task={task}
        onToggleComplete={onToggleComplete}
        onDeleteTask={onDeleteTask}
        />

      ))};
    </div>
  )
}

export default TaskList
