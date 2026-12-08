
import { element } from 'prop-types';
import React,{useState} from 'react';

function ToDoList() {

  const [Tasks , setTask] = useState([])
  const [newTask , setNewTask] = useState('')

  function handleInputChange(e) {
    setNewTask(e.target.value)
  }

  function AddTask() {
    if(newTask.trim() !== ""){
      setTask((t)=>[...t, newTask])
      setNewTask('')
    }
  }

  function DeleteTask(index) {
    const UpdatedTask = Tasks.filter((_,i) => i!== index)
    setTask(UpdatedTask)
  }

  function MoveTaskUp(index) {
    if(index > 0){
      const UpdatedTasks = [...Tasks];
      [UpdatedTasks[index] , UpdatedTasks[index - 1]] = 
      [UpdatedTasks[index-1],UpdatedTasks[index]]

      setTask(UpdatedTasks)
    }
  }

  function MoveTaskDown(index) {
    if(index < Tasks.length - 1){
      const UpdatedTasks = [...Tasks];
      [UpdatedTasks[index + 1] , UpdatedTasks[index]] = 
      [UpdatedTasks[index],UpdatedTasks[index + 1]]

      setTask(UpdatedTasks)
    }
  }


  return (
    <div className='To-do-list'>
      <h1>To Do List</h1>
      <div>
        <input type="text" value={newTask} placeholder='Enter a task...'  onChange={handleInputChange}/>
        <button className='Add-button' onClick={AddTask} >Add</button>
      </div>
      <ol>
        {Tasks.map((task,index)=> 
          <li key={index}>
            <span className='text'>{task}</span>
            <button className='Delet-button' onClick={ ()=> DeleteTask(index)}>Delete</button>
            <button className='move-button' onClick={ ()=> MoveTaskUp(index)}>⬆️</button>
            <button className='move-button' onClick={ ()=> MoveTaskDown(index)}>⬇️</button>
            </li> )}
      </ol>
    </div>
  );
}


export default ToDoList;