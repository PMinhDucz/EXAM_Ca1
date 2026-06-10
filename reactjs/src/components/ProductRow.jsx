import React from 'react';
import { BiEdit, BiTrash } from 'react-icons/bi';
import { FaRegCircle, FaRegCheckCircle, FaHourglassHalf } from 'react-icons/fa';

const TaskItem = ({ task, onEdit, onDelete }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-danger';
      case 'Medium': return 'text-warning';
      case 'Low': return 'text-success';
      default: return 'text-secondary';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'To Do': return <span className="badge bg-light text-dark border">To Do</span>;
      case 'In Progress': return <span className="badge bg-light text-dark border">In Progress</span>;
      case 'Done': return <span className="badge bg-light text-dark border">Done</span>;
      default: return null;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'To Do': return <FaRegCircle className="text-secondary fs-5" />;
      case 'In Progress': return <FaHourglassHalf className="text-primary fs-5" />;
      case 'Done': return <FaRegCheckCircle className="text-success fs-5" />;
      default: return <FaRegCircle className="text-secondary fs-5" />;
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-between p-3 mb-3 bg-white rounded shadow-sm border">
      <div className="d-flex flex-column" style={{ width: '30%' }}>
        <small className="text-muted">Task</small>
        <strong>{task.name}</strong>
      </div>
      <div className="d-flex flex-column" style={{ width: '20%' }}>
        <small className="text-muted">Priority</small>
        <strong className={getPriorityColor(task.priority)}>{task.priority}</strong>
      </div>
      <div style={{ width: '20%' }}>
        {getStatusBadge(task.status)}
      </div>
      <div className="d-flex align-items-center justify-content-end" style={{ width: '30%', gap: '15px' }}>
        {getStatusIcon(task.status)}
        <BiEdit className="text-secondary fs-4" style={{ cursor: 'pointer' }} onClick={onEdit} title="Sửa task" />
        <BiTrash className="text-danger fs-4" style={{ cursor: 'pointer' }} onClick={onDelete} title="Xóa task" />
      </div>
    </div>
  );
};

export default TaskItem;
