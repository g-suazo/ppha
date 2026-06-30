import { Container } from "react-bootstrap";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function CTASection({
  title = "Ready to start building?",
  text = "Use this section for a focused call to action.",
  buttonText = "Contact Us",
  buttonTo = "/contact",
}) {
  return (
    <section className="cta-section">
      <Container className="cta-section__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link className="btn btn-outline-action" to={buttonTo}>
          <span>{buttonText}</span>
          <FaArrowRight aria-hidden="true" />
        </Link>
      </Container>
    </section>
  );
}
