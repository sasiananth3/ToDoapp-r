import React, { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskTable from './components/TaskTable';
import { Task } from './types/Task';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const addOrUpdateTask = (task: Task) => {
    if (editIndex !== null) {
      const updatedTasks = tasks.map((t, index) => (index === editIndex ? task : t));
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, task]);
    }
  };

  const editTask = (index: number) => {
    setEditIndex(index);
  };

  const deleteTask = (index: number) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const toggleStatus = (index: number) => {
    const updatedTasks = tasks.map((task, i) => 
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  return (
    <div className="todo-container">
      <h2>Task Manager ✅</h2>
      <TaskForm addOrUpdateTask={addOrUpdateTask} editIndex={editIndex} tasks={tasks} />
      <TaskTable tasks={tasks} editTask={editTask} deleteTask={deleteTask} toggleStatus={toggleStatus} />
    </div>
  );
};

export default App;