import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddTask from './components/addTask/AddTask'
import ListTask from './components/listTask/listTask'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {

  return (
    <>
    <h1>Task Manager</h1>
    
    <AddTask/>
    <ListTask />
    </>
  )
}

export default App
