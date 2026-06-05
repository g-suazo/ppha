import { Button, Col, Form, Row } from "react-bootstrap";
import { FaArrowRight } from "react-icons/fa";

export default function StepAccount({
  errors,
  formData,
  onBlur,
  onChange,
  onNext,
}) {
  return (
    <Form noValidate onSubmit={(event) => event.preventDefault()}>
      <div className="signup-step__intro">
        <h3>Create your secure account</h3>
        <p>Use an email and phone number where our setup team can reach you.</p>
      </div>
      <Row className="g-3">
        <Col md={6}>
          <Form.Group controlId="signup-username">
            <Form.Label>Username</Form.Label>
            <Form.Control
              autoComplete="username"
              isInvalid={Boolean(errors.username)}
              name="username"
              onBlur={onBlur}
              onChange={onChange}
              placeholder="Choose a username"
              required
              type="text"
              value={formData.username}
            />
            <Form.Control.Feedback type="invalid">{errors.username}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="signup-phone">
            <Form.Label>Phone</Form.Label>
            <Form.Control
              autoComplete="tel"
              isInvalid={Boolean(errors.phone)}
              name="phone"
              onBlur={onBlur}
              onChange={onChange}
              placeholder="Your phone number"
              required
              type="tel"
              value={formData.phone}
            />
            <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group controlId="signup-email">
            <Form.Label>Email</Form.Label>
            <Form.Control
              autoComplete="email"
              isInvalid={Boolean(errors.email)}
              name="email"
              onBlur={onBlur}
              onChange={onChange}
              placeholder="you@example.com"
              required
              type="email"
              value={formData.email}
            />
            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="signup-password">
            <Form.Label>Password</Form.Label>
            <Form.Control
              autoComplete="new-password"
              isInvalid={Boolean(errors.password)}
              name="password"
              onBlur={onBlur}
              onChange={onChange}
              placeholder="Minimum 8 characters"
              required
              type="password"
              value={formData.password}
            />
            <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="signup-confirm-password">
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control
              autoComplete="new-password"
              isInvalid={Boolean(errors.confirmPassword)}
              name="confirmPassword"
              onBlur={onBlur}
              onChange={onChange}
              placeholder="Repeat your password"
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
          Next
          <FaArrowRight aria-hidden="true" />
        </Button>
      </div>
    </Form>
  );
}
