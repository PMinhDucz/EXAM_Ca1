import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onOpenAddModal, onEditTask, onDeleteTask }) => {
  return (
    <div className="mt-4 p-4 bg-white rounded shadow border">
      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
        <h2 className="fw-bold" style={{ color: '#1a1a2e' }}>Task List</h2>
        <button className="btn text-white px-4 fw-semibold rounded-pill" onClick={onOpenAddModal} style={{ backgroundColor: '#6f42c1', borderColor: '#6f42c1' }}>
          + Add Task
        </button>
      </div>
      <div>
        {tasks.map(task => (
          <TaskItem   
            key={task.id} 
            task={task} 
            onEdit={() => onEditTask(task)}
            onDelete={() => onDeleteTask(task.id)} 
          />
        ))}
        {tasks.length === 0 && (
          <div className="text-center text-muted py-4">No tasks found.</div>
        )}
      </div>
    </div>
  );
};

export default TaskList;
