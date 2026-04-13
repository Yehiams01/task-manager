function TaskCard({ task, onMove, onDelete }) {
  const statusFlow = ['pending', 'ongoing', 'completed'];
  const currentIndex = statusFlow.indexOf(task.status);

  return (
    <div className="task-card">
      <div className="task-card-body">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-description">{task.description}</p>}
        <span className="task-date">{new Date(task.createdAt).toLocaleDateString()}</span>
      </div>
      <div className="task-actions">
        {currentIndex > 0 && (
          <button
            className="btn btn-backward"
            onClick={() => onMove(task.id, statusFlow[currentIndex - 1])}
            aria-label={task.status === 'completed' ? 'Reopen' : 'Move back'}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {task.status === 'completed' ? 'Reopen' : 'Back'}
          </button>
        )}
        {currentIndex < statusFlow.length - 1 && (
          <button
            className="btn btn-forward"
            onClick={() => onMove(task.id, statusFlow[currentIndex + 1])}
            aria-label={task.status === 'pending' ? 'Start' : 'Complete'}
          >
            {task.status === 'pending' ? 'Start' : 'Complete'}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
        <button
          className="btn btn-delete"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
