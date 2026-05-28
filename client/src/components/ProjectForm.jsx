import { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";

function ProjectForm({ project, onSuccess, onCancel }) {
  const { token } = useAuth();
  const [name, setName] = useState(project ? project.name : "");
  const [artworkType, setArtworkType] = useState(
    project ? project.artworkType : "",
  );
  const [status, setStatus] = useState(
    project ? project.status : "in progress",
  );
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";
    const url = project
      ? `${apiUrl}/api/projects/${project.id}`
      : `${apiUrl}/api/projects`;
    const method = project ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, artworkType, status }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        return;
      }

      onSuccess(data);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form.Group className="mb-3">
        <Form.Label>Project Name</Form.Label>
        <Form.Control
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Artwork Type</Form.Label>
        <Form.Select
          value={artworkType}
          onChange={(e) => setArtworkType(e.target.value)}
          required
        >
          <option value="">Select type</option>
          <option value="Image">Image</option>
          <option value="Sound">Sound</option>
          <option value="Video">Video</option>
          <option value="Other">Other</option>
        </Form.Select>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Status</Form.Label>
        <Form.Select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="in progress">In Progress</option>
          <option value="completed">Completed</option>
        </Form.Select>
      </Form.Group>
      <div className="d-flex gap-2">
        <Button type="submit" variant="primary" disabled={loading}>
          {loading
            ? "Saving..."
            : project
              ? "Update Project"
              : "Create Project"}
        </Button>
        <Button variant="outline-secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </Form>
  );
}

export default ProjectForm;
