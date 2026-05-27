import { useState } from 'react'
import { Card } from 'react-bootstrap'

const steps = [
  {
    id: 1,
    title: "Gather your artwork files:",
    description: "Collect all the files for the works you are filing.",
  },
  {
    id: 2,
    title: "Note titles and dates:",
    description: "Write down the title and date created for each work.",
  },
  {
    id: 3,
    title: "Write descriptions:",
    description: "Add a brief description for each work.",
  },
  {
    id: 4,
    title: "Complete your project details:",
    description: "Make sure all artwork details are saved in your project.",
  },
  {
    id: 5,
    title: "Ready to File:",
    description:
      "Your information is organized. Click your country below to open the official copyright office website and complete your filing. Not listed? Search for your government copyright office.",
  },
];

function ChecklistStepper() {
  const [completed, setCompleted] = useState([])

  const toggleStep = (id) => {
    if (completed.includes(id)) {
      setCompleted(completed.filter((s) => s !== id))
    } else {
      setCompleted([...completed, id])
    }
  }

  const allCompleted = completed.length === steps.length

  return (
    <Card className="mt-4 p-3">
      <Card.Body>
        <Card.Title>Filing Checklist</Card.Title>
        {steps.map((step) => (
          <div key={step.id} className="d-flex align-items-start gap-3 mb-3">
            <input
              type="checkbox"
              checked={completed.includes(step.id)}
              onChange={() => toggleStep(step.id)}
              style={{ marginTop: "4px" }}
            />
            <div className="text-start">
              <strong>{step.title}</strong>
              <p className="mb-0 text-muted">{step.description}</p>
            </div>
          </div>
        ))}
        {allCompleted && (
          <div className="mt-3 d-flex gap-2 justify-content-center flex-wrap">
            <a
              href="https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en/copyright"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Canada Copyright Office
            </a>

            <a
              href="https://copyright.gov/registration/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              US Copyright Office
            </a>

            <a
              href="https://www.indautor.gob.mx/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Mexico Copyright Office
            </a>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default ChecklistStepper