import React from 'react';
import TaskRow from './TaskRow';
import { Task } from '../types/Task';

interface TaskTableProps {
  tasks: Task[];
  onToggleStatus: (index: number) => void;
  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
}

const TaskTable: React.FC<TaskTableProps> = ({ tasks, onToggleStatus, onEdit, onDelete }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Task</th>
          <th>Type</th>
          <th>Start</th>
          <th>End</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task, index) => (
          <TaskRow 
            key={index} 
            task={task} 
            onToggleStatus={() => onToggleStatus(index)} 
            onEdit={() => onEdit(index)} 
            onDelete={() => onDelete(index)} 
          />
        ))}
      </tbody>
    </table>
  );
};

export default TaskTable;