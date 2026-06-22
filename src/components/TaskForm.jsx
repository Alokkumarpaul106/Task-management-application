import React, { useState } from 'react'

const TaskForm = ({onAddTask}) => {
    const [title,setTitle]=useState("")
    const [category,setCategory]=useState("Personal")
    const [priority,setPriority]=useState("Medium")
    const [error,setError]=useState("")

    const handleSubmit=(e)=>{
        e.preventDefault();
        if(title.trim()===""){
            setError("Title is required");
            return;
        }
        const newTask={
            id:crypto.randomUUID(),
            title:title.trim(),
            category:category,
            priority:priority,
            completed:false,
            createdAt: new Date().toISOString(),
        };
        onAddTask(newTask);
        setTitle("")
        setCategory("Personal")
        setPriority("Medium")
        setError("")
    }
  return (
    <div className='max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-100'>
      <h1 className='text-2xl font-bold text-gray-800 text-center mb-6'>Add Your Task Here !</h1>
      <form onSubmit={handleSubmit} className='space-y-5'>
        <div>
            <label htmlFor="title" className='block text-sm font-medium text-gray-700 mb-1'>Task Title</label>
            <input type="text" id="title" value={title} 
            onChange={(e)=>setTitle(e.target.value)}
            placeholder='Enter Task Title'
            className='w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200'
            />
            {error && <p className='text-red-500 text-xs font-semibold mt-1.5 bg-red-50 p-2 rounded-md border border-red-100'>{error}</p>}
        </div>

        <div>
            <label htmlFor='category' className='block text-sm font-medium text-gray-700 mb-1'>Category</label>
            <select id='category' value={category} 
            onChange={(e)=>setCategory(e.target.value)}
            className='w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200'
>
    <option value="Work">Work</option>
    <option value="Personal">Personal</option>
    <option value="Health">Health</option>
    <option value="Study">Study</option>
    <option value="Other">Other</option>
    </select>
        </div>

        <div>
            <label htmlFor='priority' className='block text-sm font-medium text-gray-700 mb-1'>Priority</label>
            <select id='priority' value={priority} 
            onChange={(e)=>setPriority(e.target.value)}
            className='w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200'
>
    <option value="High">High</option>
    <option value="Medium">Medium</option>
    <option value="Low">Low</option>

    </select>
        </div>
        <button type="submit" className='w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 mt-2'>Submit</button>
      </form>
    </div>
  )
}

export default TaskForm
