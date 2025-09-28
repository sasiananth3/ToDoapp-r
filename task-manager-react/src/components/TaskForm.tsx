import React, { useState } from 'react';

const TaskForm: React.FC<{ onSave: (task: { name: string; type: string; start: string; end: string; completed: boolean }) => void }> = ({ onSave }) => {
  const [taskName, setTaskName] = useState('');
  const [taskType, setTaskType] = useState('Easy');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName || !startDate || !endDate) {
      alert('Please fill all fields');
      return;
    }

    onSave({
      name: taskName,
      type: taskType,
      start: startDate,
      end: endDate,
      completed: false,
    });

    clearInputs();
  };

  const clearInputs = () => {
    setTaskName('');
    setTaskType('Easy');
    setStartDate('');
    setEndDate('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Task Name"
        />
        <select value={taskType} onChange={(e) => setTaskType(e.target.value)}>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
        <button type="submit" className="save-btn">Save</button>
      </div>
    </form>
  );
};

export default TaskForm;