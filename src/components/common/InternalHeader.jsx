import { Container } from "react-bootstrap";

export default function InternalHeader({ eyebrow, title, text }) {
  return (
    <header className="internal-header">
      <Container>
        {eyebrow && <span className="internal-header__eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </Container>
    </header>
  );
}
