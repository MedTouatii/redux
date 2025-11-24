import React from 'react'
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import { addTask } from '../../JS/actions/toDoactions';
import { useDispatch } from 'react-redux';


const AddTask = () => {
  const [newDescription, setNewDescription] = useState("")
  const dispatch = useDispatch()
  const handleAddTask = (e) => {
    e.preventDefault();
    //dispatch add task
    dispatch(addTask({
      id : Math.random() ,
      description : newDescription,
      isDone : false
    }))
    setNewDescription("");
  }

  return (
    <div>
      <Form onSubmit={handleAddTask}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Task Description</Form.Label>
        <Form.Control
        type="text"
        value={newDescription}
        onChange={(e) => setNewDescription(e.target.value)}
        placeholder='Enter Task Description'
        required
        />
        </Form.Group>
        <Button variant="primary" type="submit">
        SUBMIT
        </Button> 
      </Form>
    
    </div>
  )
}

export default AddTask