import { createElement, useEffect, useRef } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { FaMobileAlt, FaRegCommentDots, FaRegEnvelope } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import useCmsPage from "../../hooks/useCmsPage.js";

const defaultContactItems = [
  {
    icon: FaRegCommentDots,
    title: "Live Chat:",
    text: "Click on the chat icon to start a conversation with one of our friendly support agents.",
  },
  {
    icon: FaRegEnvelope,
    title: "Email:",
    text: "Reach us at support@payperheadagents.com for any inquiries.",
    href: "mailto:support@payperheadagents.com",
  },
  {
    icon: FaMobileAlt,
    title: "Phone:",
    text: "Call our toll-free number 1-888-774-2238 for direct support.",
    href: "tel:18887742238",
  },
];

export default function ContactInfo({
  items,
  title,
  text,
}) {
  const cardsRef = useRef(null);
  const { getBlocks, renderHtml } = useCmsPage("Content", { title: "CTA Info" });
  const h1 = getBlocks("h1");
  const h3 = getBlocks("h3");
  const h5 = getBlocks("h5");
  const p = getBlocks("p");
  const resolvedTitle = title ?? h1[1]?.content ?? "Contact Information";
  const resolvedText =
    text ??
    h3[0]?.content ??
    "If you have any questions or need further information, don't hesitate to contact us.";
  const resolvedItems =
    items ??
    defaultContactItems.map((item, index) => ({
      ...item,
      title: h5[index + 1]?.content ?? item.title,
      text: p[index + 3]?.content ?? item.text,
    }));

  useEffect(() => {
    const cards = cardsRef.current;

    if (!cards) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          cards.classList.add("is-visible");
          observer.disconnect();
        }
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.25,
      },
    );

    observer.observe(cards);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="contact-info-section reveal-section reveal-animate">
      <SectionHeading
        eyebrow=""
        title={resolvedTitle}
        text={resolvedText}
      />

      <Container ref={cardsRef}>
        <Row className="g-4 justify-content-center">
          {resolvedItems.map(
            ({ icon: Icon, title: itemTitle, text: itemText, href }) => {
              const content = (
                <>
                  <div className="contact-info-card__title">
                    {createElement(Icon, { "aria-hidden": true })}
                    <h3 dangerouslySetInnerHTML={renderHtml(itemTitle)} />
                  </div>
                  <p dangerouslySetInnerHTML={renderHtml(itemText)} />
                </>
              );

              return (
                <Col xs={12} lg={4} key={itemTitle}>
                  {href ? (
                    <a className="contact-info-card" href={href}>
                      {content}
                    </a>
                  ) : (
                    <article className="contact-info-card">{content}</article>
                  )}
                </Col>
              );
            },
          )}
        </Row>
      </Container>
    </section>
  );
}
