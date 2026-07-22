import { Container } from "react-bootstrap";
import InternalHeader from "../../components/common/InternalHeader.jsx";
import PageHelmet from "../../components/common/PageHelmet.jsx";
import useCmsPage from "../../hooks/useCmsPage.js";

const resources = [
  "News and updates",
  "Downloadable documents",
  "Frequently asked questions",
  "Community announcements",
];

export default function Resources() {
  const { helmet } = useCmsPage("resources", {
    defaultHelmet: {
      title: "Resources | PPHA",
      description: "PPHA resources.",
    },
  });

  return (
    <>
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow="Resources"
        title="Helpful Resources"
        text="Use this page for guides, documents, updates, and frequently requested information."
      />
      <section className="content-section">
        <Container>
          <div className="resource-list">
            {resources.map((item) => (
              <article key={item}>
                <h3>{item}</h3>
                <p>Add a short summary and link this item to a detailed page or file.</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
