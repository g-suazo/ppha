import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import PageHelmet from "../../components/common/PageHelmet.jsx";
import useCmsPage from "../../hooks/useCmsPage.js";

export default function NotFound() {
  const { getBlocks, getText, helmet, renderHtml } = useCmsPage("404", {
    defaultHelmet: {
      title: "Page Not Found | PPHA",
      description: "The requested page could not be found.",
    },
  });

  const h1 = getBlocks("h1");
  const p = getBlocks("p");
  const divs = getBlocks("div");

  const errorCode = getText(divs[0]?.content) || "404";
  const title = h1[0]?.content || "Page Not Found";
  const description =
    p[0]?.content ||
    "The page you are looking for may have moved or is not available.";
  const buttonText = getText(p[1]?.content) || "Back Home";

  return (
    <>
      <PageHelmet helmet={helmet} />
      <section className="not-found">
        <div className="not-found__glow not-found__glow--one" aria-hidden="true" />
        <div className="not-found__glow not-found__glow--two" aria-hidden="true" />
        <Container className="not-found__container">
          <div className="not-found__card">
            <div className="not-found__code" aria-hidden="true">
              {errorCode}
            </div>
            <div className="not-found__badge">Error {errorCode}</div>
            <h1 dangerouslySetInnerHTML={renderHtml(title)} />
            <p dangerouslySetInnerHTML={renderHtml(description)} />
            <Link className="btn btn-primary-action not-found__button" to="/">
              <span aria-hidden="true">←</span>
              {buttonText}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
