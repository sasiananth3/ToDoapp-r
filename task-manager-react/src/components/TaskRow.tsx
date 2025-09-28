import React from 'react';
import { Task } from '../types/Task';

interface TaskRowProps {
  task: Task;
  onToggleStatus: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const TaskRow: React.FC<TaskRowProps> = ({ task, onToggleStatus, onEdit, onDelete }) => {
  return (
    <tr>
      <td>{task.name}</td>
      <td>{task.type}</td>
      <td>{task.start}</td>
      <td>{task.end}</td>
      <td className={task.completed ? 'completed' : 'pending'}>
        {task.completed ? 'Completed' : 'Pending'}
      </td>
      <td>
        <button className="action-btn toggle-btn" onClick={onToggleStatus}>
          {task.completed ? 'Mark Pending' : 'Mark Done'}
        </button>
        <button className="action-btn edit-btn" onClick={onEdit}>Edit</button>
        <button className="action-btn delete-btn" onClick={onDelete}>Delete</button>
      </td>
    </tr>
  );
};

export default TaskRow;