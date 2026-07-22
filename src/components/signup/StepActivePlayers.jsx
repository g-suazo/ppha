import { Button, Form, Table } from "react-bootstrap";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const rates = [
  ["1 - 20", "$15"],
  ["21 - 40", "$14"],
  ["41 - 60", "$13"],
  ["61+", "One of our sales reps will contact you to offer you the best price"],
];

export default function StepActivePlayers({
  cms,
  error,
  formData,
  onBack,
  onChange,
  onNext,
}) {
  const th = cms?.getBlocks?.("th") || [];
  const td = cms?.getBlocks?.("td") || [];
  const labels = cms?.getBlocks?.("label") || [];
  const inputs = cms?.getBlocks?.("input") || [];
  const buttons = cms?.getBlocks?.("button") || [];
  const getText = cms?.getText || ((value = "") => String(value));
  const cmsRates = rates.map(([players, rate], index) => [
    getText(td[index * 2]?.content) || players,
    getText(td[index * 2 + 1]?.content) || rate,
  ]);

  return (
    <Form noValidate onSubmit={(event) => event.preventDefault()}>

      <div className="signup-rate-table">
        <Table responsive>
          <thead>
            <tr>
              <th>{getText(th[0]?.content) || "Amount of active players"}</th>
              <th>{getText(th[1]?.content) || "Perhead Rate"}</th>
            </tr>
          </thead>
          <tbody>
            {cmsRates.map(([players, rate]) => (
              <tr key={players}>
                <td>{players}</td>
                <td>{rate}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      <Form.Group className="signup-player-field" controlId="signup-active-players">
        <Form.Label>
          {getText(labels[5]?.content) || "Enter your current amount of active players"}
        </Form.Label>
        <Form.Control
          isInvalid={Boolean(error)}
          min="1"
          max="1000000"
          name="activePlayers"
          onChange={onChange}
          placeholder={getText(inputs[5]?.content) || "For example: 25"}
          required
          type="number"
          value={formData.activePlayers}
        />
        <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
      </Form.Group>
      <div className="signup-step__buttons">
        <Button className="signup-back-button" onClick={onBack} type="button" variant="light">
          <FaArrowLeft aria-hidden="true" />
          {getText(buttons[3]?.content) || "Back"}
        </Button>
        <Button className="btn-primary-action" onClick={onNext} type="button">
          {getText(buttons[4]?.content) || "Next"}
          <FaArrowRight aria-hidden="true" />
        </Button>
      </div>
    </Form>
  );
}
