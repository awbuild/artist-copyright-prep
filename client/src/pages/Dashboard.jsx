import { useState, useEffect } from "react";
import { Container, Button, Row, Col, Alert, Card } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";
import ChecklistStepper from "../components/ChecklistStepper";

function Dashboard() {
  const { token } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";
        const response = await fetch(`${apiUrl}/api/projects`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (!response.ok) {
          setError(data.message);
          return;
        }
        setProjects(data);
      } catch (err) {
        setError("Failed to load projects");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [token]);

  const handleDelete = async (projectId) => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";
      const response = await fetch(`${apiUrl}/api/projects/${projectId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        setProjects(projects.filter((p) => p.id !== projectId));
      }
    } catch (err) {
      setError("Failed to delete project");
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setShowForm(true);
  };

  const handleFormSuccess = (savedProject) => {
    if (editingProject) {
      setProjects(
        projects.map((p) => (p.id === savedProject.id ? savedProject : p)),
      );
    } else {
      setProjects([...projects, savedProject]);
    }
    setShowForm(false);
    setEditingProject(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProject(null);
  };

  if (loading)
    return (
      <Container className="mt-5">
        <p>Loading projects...</p>
      </Container>
    );
  if (error)
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );

  return (
    <Container className="mt-4">
      <h2>Dashboard</h2>

      <div className="d-flex justify-content-between align-items-center mt-4 mb-3">
        <h4>Your Projects</h4>
        {!showForm && (
          <Button variant="primary" onClick={() => setShowForm(true)}>
            Create New Project
          </Button>
        )}
      </div>
      {showForm && (
        <Card className="p-4 mb-4">
          <h5>{editingProject ? "Edit Project" : "New Project"}</h5>
          <ProjectForm
            project={editingProject}
            onSuccess={handleFormSuccess}
            onCancel={handleCancel}
          />
        </Card>
      )}
      {projects.length === 0 ? (
        <p>No projects yet. Create your first one.</p>
      ) : (
        <Row>
          {projects.map((project) => (
            <Col key={project.id} md={4}>
              <ProjectCard
                project={project}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            </Col>
          ))}
        </Row>
      )}
      <ChecklistStepper/>
    </Container>
  );
}

export default Dashboard;
