import { useState } from "react";
import { Card, Button } from "react-bootstrap";
import ArtworkForm from "./ArtworkForm";

function ProjectCard({ project, onDelete, onEdit }) {
  const [showArtworkForm, setShowArtworkForm] = useState(false);
  const [artworks, setArtworks] = useState([]);

  const handleArtworkSuccess = (newArtwork) => {
    setArtworks([...artworks, newArtwork]);
    setShowArtworkForm(false);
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
            onClick={() => setShowArtworkForm(!showArtworkForm)}
          >
            Add Artwork
          </Button>
        </div>
        {showArtworkForm && (
          <ArtworkForm
            projectId={project.id}
            onSuccess={handleArtworkSuccess}
            onCancel={() => setShowArtworkForm(false)}
          />
        )}
        {artworks.length > 0 && (
          <div className="mt-2">
            <strong>Artworks.</strong>
            {artworks.map((artwork) => (
              <div key={artwork.id} className="mt-1">
                <p className="mb-0">
                  {artwork.title} — {artwork.dateCreated}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default ProjectCard;
