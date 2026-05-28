import { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";

function ArtworkForm({ artwork, projectId, onSuccess, onCancel }) {
  const { token } = useAuth();
  const [title, setTitle] = useState(artwork ? artwork.title : "");
  const [dateCreated, setDateCreated] = useState(
    artwork ? artwork.dateCreated : "",
  );
  const [description, setDescription] = useState(
    artwork ? artwork.description : "",
  );
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";
    const url = artwork
      ? `${apiUrl}/api/artworks/${artwork.id}`
      : `${apiUrl}/api/artworks`;
    const method = artwork ? "PUT" : "POST";

    const body = artwork
      ? { title, dateCreated, description }
      : { projectId, title, dateCreated, description };

    try {
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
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
        <Form.Label>Title</Form.Label>
        <Form.Control
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Date Created</Form.Label>
        <Form.Control
          type="date"
          value={dateCreated}
          onChange={(e) => setDateCreated(e.target.value)}
          required
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Description (optional)</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </Form.Group>
      <div className="d-flex gap-2">
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? "Saving..." : artwork ? "Update Artwork" : "Add Artwork"}
        </Button>
        <Button variant="outline-secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </Form>
  );
}

export default ArtworkForm;
