import { useState } from 'react'
import { Card, Button } from 'react-bootstrap'

const steps = [
  { id: 1, title: 'Gather your artwork files', description: 'Collect all the files for the works you are filing.' },
  { id: 2, title: 'Note titles and dates', description: 'Write down the title and date created for each work.' },
  { id: 3, title: 'Write descriptions', description: 'Add a brief description for each work.' },
  { id: 4, title: 'Calculate your filing cost', description: 'Use the cost calculator to find the best filing option.' },
  { id: 5, title: 'Complete your project details', description: 'Make sure all artwork details are saved in your project.' },
  { id: 6, title: 'Submit to Copyright Office', description: 'You are ready to file. Click the link below to go to the Copyright Office.' },
]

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
            <Button
              variant={completed.includes(step.id) ? 'success' : 'outline-secondary'}
              size="sm"
              onClick={() => toggleStep(step.id)}
            >
              {completed.includes(step.id) ? '✓' : step.id}
            </Button>
            <div>
              <strong>{step.title}</strong>
              <p className="mb-0 text-muted">{step.description}</p>
            </div>
          </div>
        ))}
        {allCompleted && (
          <div className="mt-3 text-center">
            <p className="text-success">All steps complete. You are ready to file.</p>
            
              <a href="https://copyright.gov/registration/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary">Go to Copyright Office</a>
          </div>
        )}
      </Card.Body>
    </Card>
  )
}

export default ChecklistStepper