import { createElement } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import {
  MdChatBubbleOutline,
  MdMailOutline,
  MdPhoneIphone,
} from "react-icons/md";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

export default function Contact() {
  const { getBlocks, getText, helmet, renderHtml } = useCmsPage("ContactUs", {
    defaultHelmet: {
      title: "Contact | Pay Per Head Agents",
      description: "Contact Pay Per Head Agents.",
    },
  });

  const divs = getBlocks("div");
  const h1 = getBlocks("h1");
  const h2 = getBlocks("h2");
  const h4 = getBlocks("h4");
  const h5 = getBlocks("h5");
  const p = getBlocks("p");

  const contactOptions = [
    { title: h5[0]?.content, icon: MdChatBubbleOutline, text: p[2]?.content },
    { title: h5[1]?.content, icon: MdMailOutline, text: p[3]?.content },
    { title: h5[2]?.content, icon: MdPhoneIphone, text: p[4]?.content },
  ];

  const formFields = [
    { label: h4[0]?.content, type: "text", autoComplete: "name" },
    { label: h4[1]?.content, type: "email", autoComplete: "email" },
    { label: h4[2]?.content, type: "tel", autoComplete: "tel" },
    { label: h4[3]?.content, type: "text" },
  ];

  return (
    <div className="contact-page">
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow={getText(divs[0]?.content) || "Contact"}
        title={getText(h1[0]?.content) || "Get in Touch with Our Support Team"}
        text={getText(divs[1]?.content)}
      />

      <section>
        <Container>
          <div className="mt-5">
            <div className="contact-accent-line"></div>
            <p
              className="contact-intro-text"
              dangerouslySetInnerHTML={renderHtml(p[0]?.content)}
            />
          </div>

          <div className="contact-info-panel">
            <SectionHeading
              title={h2[0]?.content}
              text={p[1]?.content}
              renderHtml={renderHtml}
            />
            <div className="contact-grid">
              {contactOptions.map(({ title, icon, text }) => (
                <article className="contact-card" key={title}>
                  <div className="contact-card__header">
                    {createElement(icon, {
                      className: "contact-card__icon",
                      "aria-hidden": true,
                    })}
                    <h3 dangerouslySetInnerHTML={renderHtml(title)} />
                  </div>
                  <p dangerouslySetInnerHTML={renderHtml(text)} />
                </article>
              ))}
            </div>
          </div>

          <Form className="contact-form-premium">
            <div className="contact-form__header">
              <SectionHeading
                title={h2[1]?.content}
                text={p[5]?.content}
                renderHtml={renderHtml}
              />
            </div>
            <Row className="g-3 justify-content-center">
              {formFields.map(({ label, ...controlProps }, index) => (
                <Col md={12} lg={9} key={index}>
                  <Form.Group>
                    <Form.Label>{getText(label)}</Form.Label>
                    <Form.Control
                      {...controlProps}
                      placeholder={getText(label)}
                    />
                  </Form.Group>
                </Col>
              ))}
              <Col md={12} lg={9}>
                <Form.Group>
                  <Form.Label>{getText(h4[4]?.content)}</Form.Label>
                  <Form.Control
                    as="textarea"
                    placeholder={getText(h4[4]?.content)}
                    rows={5}
                  />
                </Form.Group>
              </Col>
              <Col xs={12} className="mb-5">
                <Button
                  className="btn-primary-action contact-submit-btn"
                  type="button"
                >
                  {getText(h4[5]?.content) || "Submit"}
                </Button>
              </Col>
            </Row>
          </Form>
        </Container>
      </section>
    </div>
  );
}
