
function SessionList({ sessions, onEdit, onDelete }) {
  return (
    <div>
      <h2>Development Sessions</h2>

      {sessions.length === 0 ? (
        <p>No development sessions found.</p>
      ) : (
        sessions.map((session) => (
          <div key={session.id}>
            <h3>{session.title}</h3>
            <p>{session.description || "No description"}</p>
            <p>Status: {session.status}</p>

            <button onClick={() => onEdit(session)}>
              Edit
            </button>

            <button onClick={() => onDelete(session.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default SessionList;
