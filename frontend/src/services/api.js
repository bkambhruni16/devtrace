
const API_BASE_URL = "http://localhost:9000";

// Get all development sessions
export const getSessions = async () => {
  const response = await fetch(`${API_BASE_URL}/sessions/`);

  if (!response.ok) {
    throw new Error("Failed to fetch sessions");
  }

  return response.json();
};

// Create a development session
export const createSession = async (sessionData) => {
  const response = await fetch(`${API_BASE_URL}/sessions/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(sessionData),
  });

  if (!response.ok) {
    throw new Error("Failed to create session");
  }

  return response.json();
};

// Update a development session
export const updateSession = async (id, sessionData) => {
  const response = await fetch(`${API_BASE_URL}/sessions/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(sessionData),
  });

  if (!response.ok) {
    throw new Error("Failed to update session");
  }

  return response.json();
};

// Delete a development session
export const deleteSession = async (id) => {
  const response = await fetch(`${API_BASE_URL}/sessions/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete session");
  }

  return response.json();
};
