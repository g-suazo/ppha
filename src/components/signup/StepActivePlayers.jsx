import { Button, Form, Table } from "react-bootstrap";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const rates = [
  ["1 - 20", "$15"],
  ["21 - 40", "$14"],
  ["41 - 60", "$13"],
  ["61+", "One of our sales reps will contact you to offer you the best price"],
];

export default function StepActivePlayers({
  error,
  formData,
  onBack,
  onChange,
  onNext,
}) {
  return (
    <Form noValidate onSubmit={(event) => event.preventDefault()}>
      <div className="signup-step__intro">
        <h3>A rate that scales with you</h3>
        <p>Your active player count helps us prepare the right setup and pricing.</p>
      </div>
      <div className="signup-rate-table">
        <Table responsive>
          <thead>
            <tr>
              <th>Amount of active players</th>
              <th>Perhead Rate</th>
            </tr>
          </thead>
          <tbody>
            {rates.map(([players, rate]) => (
              <tr key={players}>
                <td>{players}</td>
                <td>{rate}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      <Form.Group className="signup-player-field" controlId="signup-active-players">
        <Form.Label>Enter your current amount of active players</Form.Label>
        <Form.Control
          isInvalid={Boolean(error)}
          min="1"
          name="activePlayers"
          onChange={onChange}
          placeholder="For example: 25"
          required
          type="number"
          value={formData.activePlayers}
        />
        <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
      </Form.Group>
      <div className="signup-step__buttons">
        <Button className="signup-back-button" onClick={onBack} type="button" variant="light">
          <FaArrowLeft aria-hidden="true" />
          Back
        </Button>
        <Button className="btn-primary-action" onClick={onNext} type="button">
          Next
          <FaArrowRight aria-hidden="true" />
        </Button>
      </div>
    </Form>
  );
}
