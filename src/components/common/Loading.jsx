import { Spinner } from "react-bootstrap";

export default function Loading() {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <Spinner animation="border" />
      <span className="visually-hidden">Loading</span>
    </div>
  );
}
