//IMPORT
import { ADD_TASK, DELETE_TASK, EDIT_TASK, DONE_TASK } from "../actionTypes/toDoactionType";
//INTIAL STATE
const intialState = {
    tasksArray: [
        {
            id : Math.random(),
            description : "TEST Task 1",
            isDone : false
        },
        {
            id : Math.random(),
            description : "TEST Task 2",
            isDone : false
        },
    ]
};

//PURE FUNCTION
const toDoReducer = (state=intialState, { type, payload }) => {
    switch (type) {
        case ADD_TASK:
            return {
                ...state,
                tasksArray: [...state.tasksArray, payload],
            };
            //push de la nouvelle tache dans le tableau
        case DELETE_TASK:
            return {
                ...state,
                tasksArray: state.tasksArray.filter((task) => task.id !== payload),
            };
            //enlever la tache supprimée du tableau
        case EDIT_TASK:
            return {
                ...state,
                tasksArray: state.tasksArray.map((task) =>
                    task.id === payload.id ? { ...task, description: payload.descriptionToEdit } : task
                ),
            };

        case DONE_TASK:
            return {
                ...state, 
                tasksArray: state.tasksArray.map((task) =>
                    task.id === payload ? { ...task, isDone: !task.isDone } : task
                ),
            };
        default:
            return state;
    }
};


//EXPORT
export default toDoReducer;