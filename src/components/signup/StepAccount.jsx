import { Button, Col, Form, Row } from "react-bootstrap";
import { FaArrowRight } from "react-icons/fa";

export default function StepAccount({
  cms,
  errors,
  formData,
  onBlur,
  onChange,
  onNext,
}) {
  const labels = cms?.getBlocks?.("label") || [];
  const inputs = cms?.getBlocks?.("input") || [];
  const buttons = cms?.getBlocks?.("button") || [];
  const getText = cms?.getText || ((value = "") => String(value));

  return (
    <Form noValidate onSubmit={(event) => event.preventDefault()}>
      <Row className="g-3">
        <Col md={6}>
          <Form.Group controlId="signup-username">
            <Form.Label>{getText(labels[0]?.content) || "Username"}</Form.Label>
            <Form.Control
              autoComplete="username"
              isInvalid={Boolean(errors.username)}
              maxLength={50}
              name="username"
              onBlur={onBlur}
              onChange={onChange}
              placeholder={getText(inputs[0]?.content) || "Choose a username"}
              required
              type="text"
              value={formData.username}
            />
            <Form.Control.Feedback type="invalid">{errors.username}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="signup-phone">
            <Form.Label>{getText(labels[1]?.content) || "Phone"}</Form.Label>
            <Form.Control
              autoComplete="tel"
              isInvalid={Boolean(errors.phone)}
              maxLength={30}
              name="phone"
              onBlur={onBlur}
              onChange={onChange}
              placeholder={getText(inputs[1]?.content) || "Your phone number"}
              required
              type="tel"
              value={formData.phone}
            />
            <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group controlId="signup-email">
            <Form.Label>{getText(labels[2]?.content) || "Email"}</Form.Label>
            <Form.Control
              autoComplete="email"
              isInvalid={Boolean(errors.email)}
              maxLength={254}
              name="email"
              onBlur={onBlur}
              onChange={onChange}
              placeholder={getText(inputs[2]?.content) || "you@example.com"}
              required
              type="email"
              value={formData.email}
            />
            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="signup-password">
            <Form.Label>{getText(labels[3]?.content) || "Password"}</Form.Label>
            <Form.Control
              autoComplete="new-password"
              isInvalid={Boolean(errors.password)}
              maxLength={128}
              name="password"
              onBlur={onBlur}
              onChange={onChange}
              placeholder={getText(inputs[3]?.content) || "Minimum 8 characters"}
              required
              type="password"
              value={formData.password}
            />
            <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="signup-confirm-password">
            <Form.Label>{getText(labels[4]?.content) || "Confirm Password"}</Form.Label>
            <Form.Control
              autoComplete="new-password"
              isInvalid={Boolean(errors.confirmPassword)}
              maxLength={128}
              name="confirmPassword"
              onBlur={onBlur}
              onChange={onChange}
              placeholder={getText(inputs[4]?.content) || "Repeat your password"}
              required
              type="password"
              value={formData.confirmPassword}
            />
            <Form.Control.Feedback type="invalid">
              {errors.confirmPassword}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
      </Row>
      <div className="signup-step__buttons">
        <Button className="btn-primary-action" onClick={onNext} type="button">
          {getText(buttons[0]?.content) || "Next"}
          <FaArrowRight aria-hidden="true" />
        </Button>
      </div>
    </Form>
  );
}
