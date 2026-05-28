import { useState, useEffect } from "react";
import { Card, Button } from "react-bootstrap";
import ArtworkForm from "./ArtworkForm";
import { useAuth } from "../context/AuthContext";

function ProjectCard({ project, onDelete, onEdit }) {
  const { token } = useAuth();
  const [showArtworkForm, setShowArtworkForm] = useState(false);
  const [artworks, setArtworks] = useState([]);
  const [editingArtwork, setEditingArtwork] = useState(null);

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";
        const response = await fetch(`${apiUrl}/api/artworks`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        const projectArtworks = data.filter((a) => a.projectId === project.id);
        setArtworks(projectArtworks);
      } catch (err) {
        console.error("Failed to fetch artworks:", err);
      }
    };

    fetchArtworks();
  }, [project.id, token]);

  const handleArtworkSuccess = (savedArtwork) => {
    if (editingArtwork) {
      setArtworks(
        artworks.map((a) => (a.id === savedArtwork.id ? savedArtwork : a)),
      );
    } else {
      setArtworks([...artworks, savedArtwork]);
    }
    setShowArtworkForm(false);
    setEditingArtwork(null);
  };

  const handleEditArtwork = (artwork) => {
    setEditingArtwork(artwork);
    setShowArtworkForm(true);
  };

  const handleDeleteArtwork = async (artworkId) => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";
      const response = await fetch(`${apiUrl}/api/artworks/${artworkId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        setArtworks(artworks.filter((a) => a.id !== artworkId));
      }
    } catch (err) {
      console.error("Failed to delete artwork:", err);
    }
  };

  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>{project.name}</Card.Title>
        <Card.Text>Type. {project.artworkType}</Card.Text>
        <Card.Text>Status. {project.status}</Card.Text>
        <div className="d-flex gap-2 mb-3">
          <Button
            variant="outline-primary"
            size="sm"
            onClick={() => onEdit(project)}
          >
            Edit
          </Button>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => onDelete(project.id)}
          >
            Delete
          </Button>
          <Button
            variant="outline-success"
            size="sm"
            onClick={() => {
              setEditingArtwork(null);
              setShowArtworkForm(!showArtworkForm);
            }}
          >
            Add Artwork
          </Button>
        </div>
        {showArtworkForm && (
          <ArtworkForm
            artwork={editingArtwork}
            projectId={project.id}
            onSuccess={handleArtworkSuccess}
            onCancel={() => {
              setShowArtworkForm(false);
              setEditingArtwork(null);
            }}
          />
        )}
        {artworks.length > 0 && (
          <div className="mt-2">
            <strong>Artworks.</strong>
            {artworks.map((artwork) => (
              <div key={artwork.id} className="mt-2 p-2 border rounded">
                <p className="mb-1">
                  <strong>{artwork.title}</strong> — {artwork.dateCreated}
                </p>
                {artwork.description && (
                  <p className="mb-1 text-muted">{artwork.description}</p>
                )}
                <div className="d-flex gap-2">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => handleEditArtwork(artwork)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDeleteArtwork(artwork.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default ProjectCard;
