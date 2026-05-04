import { useState } from 'react';
import { TaskInput } from '../components/TaskInput';

export const TasksPage = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, { id: tasks.length, task }]);
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <section>
      <h1>My Task List</h1>
      {tasks.length === 0 ? (
        <p>No tasks yet. Add a task to get started!</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.task}{' '}
              <button className="delete-btn" onClick={() => handleDelete(task.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
      <TaskInput onAddTask={addTask} />
    </section>
  );
};