
import { useEffect, useState } from "react";

function SessionForm({
  onSessionCreated,
  initialData,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("in_progress");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description || "");
      setStatus(initialData.status);
    } else {
      setTitle("");
      setDescription("");
      setStatus("in_progress");
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const sessionData = {
      title,
      description: description || null,
      status,
    };

    await onSessionCreated(sessionData);

    setTitle("");
    setDescription("");
    setStatus("in_progress");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>
        {initialData ? "Edit Development Session" : "Create Development Session"}
      </h2>

      <input
        type="text"
        placeholder="Session title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        minLength={3}
        maxLength={100}
        required
      />

      <textarea
        placeholder="Session description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
        <option value="paused">Paused</option>
      </select>

      <button type="submit">
        {initialData ? "Update Session" : "Create Session"}
      </button>
    </form>
  );
}

export default SessionForm;
