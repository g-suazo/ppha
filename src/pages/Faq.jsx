import { Accordion, Container } from "react-bootstrap";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

const questions = [
  {
    question: "What should this page include?",
    answer: "Use this page for the most common customer questions and service details.",
  },
  {
    question: "Can this content come from the CMS?",
    answer: "Yes. The CMS hook/provider pattern is already in place for this route.",
  },
  {
    question: "Is this final copy?",
    answer: "No. This is starter copy ready to be replaced with approved website content.",
  },
];

export default function Faq() {
  const { helmet } = useCmsPage("faq", {
    defaultHelmet: {
      title: "FAQs | PPHA",
      description: "Frequently asked questions for PPHA.",
    },
  });

  return (
    <>
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow="FAQs"
        title="Frequently Asked Questions"
        text="Placeholder questions for the future support and sales flow."
      />
      <section className="content-section">
        <Container>
          <Accordion className="faq-list">
            {questions.map((item, index) => (
              <Accordion.Item eventKey={String(index)} key={item.question}>
                <Accordion.Header>{item.question}</Accordion.Header>
                <Accordion.Body>{item.answer}</Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Container>
      </section>
    </>
  );
}
