
import { useEffect, useState } from "react";

import SessionForm from "../components/SessionForm";
import SessionList from "../components/SessionList";

import {
  getSessions,
  createSession,
  updateSession,
  deleteSession,
} from "../services/api";

function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [editingSession, setEditingSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSessions = async () => {
    try {
      const data = await getSessions();
      setSessions(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleCreateSession = async (sessionData) => {
    try {
      const newSession = await createSession(sessionData);

      setSessions((previous) => [...previous, newSession]);
      setError("");
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const handleUpdateSession = async (sessionData) => {
    try {
      const updatedSession = await updateSession(
        editingSession.id,
        sessionData
      );

      setSessions((previous) =>
        previous.map((session) =>
          session.id === updatedSession.id
            ? updatedSession
            : session
        )
      );

      setEditingSession(null);
      setError("");
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const handleDeleteSession = async (id) => {
    try {
      await deleteSession(id);

      setSessions((previous) =>
        previous.filter((session) => session.id !== id)
      );

      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>DevTrace Dashboard</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {loading ? (
        <p>Loading sessions...</p>
      ) : (
        <>
          <SessionForm
            key={editingSession?.id ?? "new"}
            initialData={editingSession}
            onSessionCreated={
              editingSession
                ? handleUpdateSession
                : handleCreateSession
            }
          />

          {editingSession && (
            <button onClick={() => setEditingSession(null)}>
              Cancel Edit
            </button>
          )}

          <SessionList
            sessions={sessions}
            onEdit={setEditingSession}
            onDelete={handleDeleteSession}
          />
        </>
      )}
    </div>
  );
}

export default Dashboard;
