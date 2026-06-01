import { Col, Container, Row } from "react-bootstrap";
import CTASection from "../components/common/CTASection.jsx";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

const starterPoints = [
  "Feature overview section",
  "Benefits and use cases",
  "CMS-ready page content",
];

export default function ServiceDetail({ pageType, eyebrow, title, description }) {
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
          <SectionHeading
            align="start"
            eyebrow="Overview"
            title={`${title} Starter Page`}
            text="This placeholder follows the reusable page pattern and is ready for final content."
          />
          <Row className="g-4">
            {starterPoints.map((point) => (
              <Col md={4} key={point}>
                <article className="feature-card">
                  <h3>{point}</h3>
                  <p>Add page-specific copy, media, or CMS-driven blocks here.</p>
                </article>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <CTASection
        title={`Interested in ${title}?`}
        text="Use this area to move visitors toward demo access or signup."
        buttonText="Get Started"
        buttonTo="/sign"
      />
    </>
  );
}
