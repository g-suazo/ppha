import { Container } from "react-bootstrap";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

export default function PolicyPage({ pageType, eyebrow = "Resources", title, description }) {
  const { helmet } = useCmsPage(pageType, {
    defaultHelmet: {
      title: `${title} | PPHA`,
      description,
    },
  });

  return (
    <>
      <PageHelmet helmet={helmet} />
      <InternalHeader eyebrow={eyebrow} title={title} text={description} />
      <section className="content-section">
        <Container>
          <div className="text-panel">
            <h2>{title}</h2>
            <p>
              This is placeholder policy content. Replace it with approved copy
              before publishing the website.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
