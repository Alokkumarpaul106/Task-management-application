import React, { useEffect, useState } from 'react'
import AppHeader from './components/AppHeader'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import TaskItem from './components/TaskItem'
import TaskFilter from './components/TaskFilter'

const App = () => {
  const [tasks,setTasks]=useState([])
  const [filter,setFilter]=useState("all")
  const handleAddTask=(newTask)=>{
    const updatedTasks=[...tasks,newTask]
    setTasks(updatedTasks);
    localStorage.setItem("tasks",JSON.stringify(updatedTasks));
};
  function handleToggleComplete(id) {
    const updatedTasks = tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task
    )

    setTasks(updatedTasks)
    localStorage.setItem("tasks", JSON.stringify(updatedTasks))
  }
const handleDeleteTask=(id)=>{
  const updatedTasks= tasks.filter((task)=>task.id !==id);
  setTasks(updatedTasks)
  localStorage.setItem("tasks",JSON.stringify(updatedTasks));
}

const filteredTasks=tasks.filter((task)=>{
if(filter==="completed") return task.completed;
if(filter ==="pending") return ! task.completed;
return true;
})

const taskCounts={
  all:tasks.length,
  completed:tasks.filter((t)=>t.completed).length,
  pending:tasks.filter((t)=>! t.completed).length,
}


useEffect(()=>{
  const storeTasks=JSON.parse(localStorage.getItem("tasks"))|| [];
setTasks(storeTasks);
},[])



  return (
    <div>
      <AppHeader/>
      <TaskForm onAddTask={handleAddTask}/>

      <TaskFilter currentFilter={filter}
      onFilterChange={setFilter}
      taskCounts={taskCounts}
      />

      <TaskList
      tasks={filteredTasks}
      onToggleComplete={handleToggleComplete}
      onDeleteTask={handleDeleteTask}
      />
    
    </div>
  )
}

export default App
