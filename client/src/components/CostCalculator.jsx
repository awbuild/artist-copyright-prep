import { useState } from "react";
import { Container, Form, Card } from "react-bootstrap";

function CostCalculator() {
  const [numWorks, setNumWorks] = useState(1);

  const singleCost = 65;
  const groupCost = 65;
  const savings = numWorks > 1 ? numWorks * singleCost - groupCost : 0;

  return (
    <Card className="mt-4 p-3">
      <Card.Body>
        <Card.Title>Filing Cost Calculator</Card.Title>
        <Form.Group>
          <Form.Label>How many works are you filing?</Form.Label>
          <Form.Control
            type="number"
            min="1"
            value={numWorks}
            onChange={(e) => setNumWorks(Number(e.target.value))}
          />
        </Form.Group>
        <div className="mt-3">
          {numWorks === 1 ? (
            <p>
              Single registration. <strong>$65</strong>
            </p>
          ) : (
            <>
              <p>
                Group registration. <strong>$65</strong> covers all {numWorks}{" "}
                works.
              </p>
              <p className="text-success">
                You save <strong>${savings}</strong> compared to filing
                individually.
              </p>
            </>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default CostCalculator;
