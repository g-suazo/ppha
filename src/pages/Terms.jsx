import { Container } from "react-bootstrap";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

export default function Terms() {
  const { helmet } = useCmsPage("terms", {
    defaultHelmet: {
      title: "Terms | PPHA",
      description: "PPHA terms and conditions.",
    },
  });

  return (
    <>
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow="Terms"
        title="Terms and Conditions"
        text="Add the legal terms, privacy notes, or policy content for the website."
      />
      <section className="content-section">
        <Container>
          <div className="text-panel">
            <p>
              This is placeholder policy content. Replace it with reviewed legal copy
              before publishing the website.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
