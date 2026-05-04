import { useState } from 'react';
import "./App.css";
import { TaskInput } from './components/TaskInput';

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, {id : tasks.length, task : task}]);
  }

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  }

  return (
    <>
      <h1>My Task List</h1>
      {
        tasks.length === 0 ? (
          <p>No tasks yet. Add a task to get started!</p>
        ) : (
          <ul>
            {tasks.map((task, index) => (
              <li key={index}>{task.task} <button className="delete-btn" onClick={() => handleDelete(task.id)}>Delete</button></li>
            ))}
          </ul>
        )
      }
      <TaskInput onAddTask={addTask} />
    </>
  )
}

export default App
