import { Link } from "react-router-dom";

export default function ReadyCTA({
  title = "Ready to See How We Can Help?",
  text = "Explore our platform and see how PayPerHeadAgents.com can transform your sportsbook and casino operations. Have questions? Don't hesitate to contact us.",
  primaryText = "Request A Demo",
  primaryTo = "/demo",
  secondaryText = "Contact Us",
  secondaryTo = "/contact-us",
  className = "",
}) {
  const sectionClassName = ["ready-cta", "text-center", "p-4", "p-lg-5", className]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={sectionClassName}>
      <h2 className="mb-3">{title}</h2>
      <p className="mx-auto mb-0">{text}</p>
      <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
        <Link className="btn btn-primary-action" to={primaryTo}>
          {primaryText}
        </Link>
        <Link className="btn btn-outline-action" to={secondaryTo}>
          {secondaryText}
        </Link>
      </div>
    </section>
  );
}
