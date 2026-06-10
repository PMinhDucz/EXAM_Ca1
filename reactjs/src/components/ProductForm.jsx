import React, { useState } from 'react';

const AddTaskModal = ({ show, onClose, onSave, initialData }) => {
  const [taskName, setTaskName] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('To Do'); 
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (show) {
      if (initialData) {
        setTaskName(initialData.name);
        setPriority(initialData.priority);
        setStatus(initialData.status);
      } else {
        setTaskName('');
        setPriority('Medium');
        setStatus('To Do');
      }
      setError('');
    }
  }, [show, initialData]);

  const handleSubmit = () => {
    const trimmedName = taskName.trim();
    
    if (!trimmedName) {
      setError('Tên công việc không được để trống.');
      return;
    }
    if (trimmedName.length > 100) {
      setError('Tên công việc không được vượt quá 100 kí tự.');
      return;
    }

    onSave({
      ...(initialData || {}),
      name: trimmedName,
      priority: priority,
      status: status
    });
    
    onClose();
  };

  return (
    <div className={`modal ${show ? 'd-block' : 'd-none'}`} tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content shadow-lg border-0 rounded-4">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold">{initialData ? 'Edit Task' : 'Add Task'}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-4">
              <label className="form-label text-muted small fw-semibold">Task</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Type your task here..." 
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
              />
              {error && <small className="text-danger mt-1 d-block">{error}</small>}
            </div>
            <div className="mb-3">
              <label className="form-label text-muted small fw-semibold">Priority</label>
              <div className="d-flex gap-3">
                <button 
                  type="button" 
                  className={`btn rounded-pill px-4 ${priority === 'High' ? 'btn-danger' : 'btn-outline-danger'}`} 
                  onClick={() => setPriority('High')}>High</button>
                <button 
                  type="button" 
                  className={`btn rounded-pill px-4 ${priority === 'Medium' ? 'btn-warning text-white' : 'btn-outline-warning'}`} 
                  onClick={() => setPriority('Medium')}>Medium</button>
                <button 
                  type="button" 
                  className={`btn rounded-pill px-4 ${priority === 'Low' ? 'btn-success' : 'btn-outline-success'}`} 
                  onClick={() => setPriority('Low')}>Low</button>
              </div>
            </div>
            
\            {initialData && (
              <div className="mb-3">
                <label className="form-label text-muted small fw-semibold">Status</label>
                <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Done">Done</option>
                </select>
              </div>
            )}

          </div>
          <div className="modal-footer border-0 pt-0 justify-content-end">
            <button type="button" className="btn btn-secondary px-5 rounded-pill" onClick={handleSubmit}>
              {initialData ? 'Save Changes' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTaskModal;
