import { useState, useEffect } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function ProfilePage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (!response.ok) {
          setError(data.message);
          return;
        }
        setUsername(data.username);
        setEmail(data.email);
      } catch (err) {
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch("http://localhost:3001/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ username, email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        return;
      }

      setSuccess("Profile updated successfully");
      setEditing(false);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (loading)
    return (
      <Container className="mt-5">
        <p>Loading profile...</p>
      </Container>
    );

  return (
    <Container className="mt-5" style={{ maxWidth: "500px" }}>
      <Card className="p-4">
        <h2 className="mb-4">Profile</h2>
        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}
        {editing ? (
          <Form onSubmit={handleUpdate}>
            <Form.Group className="mb-3">
              <Form.Label>Username</Form.Label>
              <Form.Control
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>
            <div className="d-flex gap-2">
              <Button type="submit" variant="primary">
                Save
              </Button>
              <Button
                variant="outline-secondary"
                onClick={() => setEditing(false)}
              >
                Cancel
              </Button>
            </div>
          </Form>
        ) : (
          <div>
            <p>
              <strong>Username.</strong> {username}
            </p>
            <p>
              <strong>Email.</strong> {email}
            </p>
            <div className="d-flex gap-2 mt-3">
              <Button
                variant="outline-primary"
                onClick={() => setEditing(true)}
              >
                Edit Profile
              </Button>
              <Button variant="danger" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        )}
      </Card>
    </Container>
  );
}

export default ProfilePage;
