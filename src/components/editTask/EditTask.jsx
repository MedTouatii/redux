import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import { useDispatch } from 'react-redux';
import { editTask } from '../../JS/actions/toDoactions';


function EditTask({ task }) {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [descriptionEdited, setDescriptionEdited] = useState(task.description); 
  const dispatch = useDispatch();
  //console.log(descriptionEdited);
  const handleEditTask = (e) => {
    e.preventDefault();
    dispatch(editTask(task.id, descriptionEdited));
    handleClose();
  }

  return (
    <>
      <Button variant="warning" onClick={handleShow}>
        Edit
      </Button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>

        <form onSubmit={handleEditTask}>
        <Modal.Body>
        <Form.Group className="mb-3">
        <Form.Control
        type="text"
        required
        value={descriptionEdited}
        onChange={(e) => setDescriptionEdited(e.target.value)}
        />
        </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" type="submit">
            Save Changes
          </Button>
        </Modal.Footer>
        </form>

      </Modal>
    </>
  );
}

export default EditTask;