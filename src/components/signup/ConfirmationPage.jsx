import { Button, Modal } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";

const fallbackConfirmation = `
  <p>Thank you for registering with <a href="https://payperheadagents.com/">payperheadagents.com</a>!</p>
  <p>We’re excited to have you take the first step towards growing your business with our industry-leading Pay Per Head services. A dedicated customer service representative will be in touch with you shortly to discuss your needs and provide more details on how we can help you succeed.</p>
  <p>In the meantime, if you have any immediate questions or need assistance, don’t hesitate to reach out to us at <a href="tel:+18887742238">1-888-774-2238</a> or via email at <a href="mailto:support@payperheadagents.com">support@payperheadagents.com</a>.</p>
  <p>We look forward to partnering with you!</p>
  <p class="signup-confirmation-modal__signature">Best regards,<br>The <a href="https://payperheadagents.com/">PayPerHeadAgents.com</a> Team</p>
`;

export default function ConfirmationPage({ cms, onClose, show }) {
  const divs = cms?.getBlocks?.("div") || [];
  const renderHtml = cms?.renderHtml || ((html) => ({ __html: html || "" }));

  return (
    <Modal
      centered
      className="signup-confirmation-modal"
      onHide={onClose}
      show={show}
      size="lg"
    >
      <Modal.Header closeButton>
        <Modal.Title>
          <FaCheckCircle aria-hidden="true" />
          Registration received
        </Modal.Title>
      </Modal.Header>
      <Modal.Body
        dangerouslySetInnerHTML={renderHtml(
          divs[4]?.content || fallbackConfirmation,
        )}
      />
      <Modal.Footer>
        <Button className="btn-primary-action" onClick={onClose} type="button">
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
