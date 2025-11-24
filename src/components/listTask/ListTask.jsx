import React, { use } from 'react'
import Task from '../task/task'
import { useSelector } from 'react-redux'
import Button from 'react-bootstrap/Button';
import { useState } from 'react';



const ListTask = () => {
  const tasks = useSelector((state) => state.toDoReducer.tasksArray)
  const [filter, setFilter] = useState('All');
  return (
    <div>
      <div>
        <Button variant="dark" className='m-3' onClick={() => setFilter("ALL")}>All</Button>
        <Button variant="info" className='m-3' onClick={() => setFilter("DONE")}>Done</Button>
        <Button variant="secondary" className='m-3' onClick={() => setFilter("UNDONE")}>Undone</Button>
      </div>

      {
      filter === "DONE" ? 
      tasks.filter(task => task.isDone === false) .map((task, index) => ( <Task key={index} task={task} /> ))

      : filter === "UNDONE" ? 
      tasks.filter(task => task.isDone === true) .map((task, index) => ( <Task key={index} task={task} /> ))
      
   
     : tasks.map((task, index) => ( <Task key={index} task={task} /> )) } 
     
    </div>
    
  )
}

export default ListTask