import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import PageHelmet from "../components/common/PageHelmet.jsx";

export default function NotFound() {
  return (
    <>
      <PageHelmet
        helmet={{
          title: "Page Not Found | PPHA",
          description: "The requested page could not be found.",
        }}
      />
      <section className="not-found">
        <Container>
          <span>404</span>
          <h1>Page Not Found</h1>
          <p>The page you are looking for may have moved or is not available.</p>
          <Link className="btn btn-primary-action" to="/">
            Back Home
          </Link>
        </Container>
      </section>
    </>
  );
}
