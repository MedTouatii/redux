
import Accordion from 'react-bootstrap/Accordion';
import Button from 'react-bootstrap/Button';
import { useDispatch } from 'react-redux';
import { deleteTask, doneTask } from '../../JS/actions/toDoactions';
import EditTask from '../editTask/EditTask';


const Task = ({task}) => {
  const dispatch = useDispatch()
  return (
    <div>
      <Accordion defaultActiveKey="0">
        <Accordion.Item eventKey="0">
          <Accordion.Header><h4 style={{ textDecoration: task.isDone ? "line-through" : null}}> {task.description}</h4> </Accordion.Header>
          <Accordion.Body>
          <div>
            <EditTask task={task} />
            <Button variant="outline-danger" onClick={() => dispatch(deleteTask(task.id))}>Delete</Button>
            <Button variant="outline-success" onClick={()=> dispatch(doneTask(task.id))}>
              
              {task.isDone ? "Undone" : "Done"}
              
              </Button> 
          </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </div>
  )
}

export default Task