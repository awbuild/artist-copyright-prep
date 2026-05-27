import { Link } from "react-router-dom";
import { Container, Button } from "react-bootstrap";

function LandingPage() {
  return (
    <Container className="mt-5 text-center">
      <h1>Artist Copyright Prep</h1>
      <p className="lead mt-3">
        Organize and prepare your copyright filings before submitting to the US
        Copyright Office.
      </p>
      <p className="text-muted">
        This app is an organizational tool, not a legal service.
      </p>
      <div className="mt-4">
        <Button as={Link} to="/register" variant="primary" size="lg">
          Get Started
        </Button>
      </div>
      <p className="mt-3">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </Container>
  );
}

export default LandingPage;
