import { createElement, useEffect, useRef } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { FaMobileAlt, FaRegCommentDots, FaRegEnvelope } from "react-icons/fa";
import SectionHeading from "./SectionHeading";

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
  items = defaultContactItems,
  title = "Contact Information",
  text = "If you have any questions or need further information, don't hesitate to contact us. Our team is here to help you make the most of our casino solutions.",
}) {
  const cardsRef = useRef(null);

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
    <section className="contact-info-section">
      <SectionHeading
        eyebrow=""
        title={title}
        text={text}
      />

      <Container ref={cardsRef}>
        <Row className="g-4 justify-content-center">
          {items.map(
            ({ icon: Icon, title: itemTitle, text: itemText, href }) => {
              const content = (
                <>
                  <div className="contact-info-card__title">
                    {createElement(Icon, { "aria-hidden": true })}
                    <h3>{itemTitle}</h3>
                  </div>
                  <p>{itemText}</p>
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
