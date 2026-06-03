import { Col, Container, Row } from "react-bootstrap";
import {
  FaCheckCircle,
  FaCogs,
  FaHeadset,
  FaLightbulb,
  FaMobileAlt,
  FaUserTie,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import CTASection from "../components/common/CTASection.jsx";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";
import dataImage from "../assets/about/three_data.jpg";
import succeedImage from "../assets/about/two_succeed.jpg";
import trustImage from "../assets/about/one_trust.jpg";

const differentiators = [
  {
    icon: FaUserTie,
    title: "Real People, Real Support",
    text: "Our industry experts are always available to answer your questions, provide technical help, or share best practices. We're here to guide you every step of the way.",
  },
  {
    icon: FaMobileAlt,
    title: "User-Friendly Platform",
    text: "Our platform is built by industry veterans who understand the challenges of managing a sportsbook or casino. It provides all the tools you need in one place, with real-time data, easy-to-use settings, and top-notch security features to keep you competitive.",
  },
  {
    icon: FaLightbulb,
    title: "Constant Innovation",
    text: "We're always looking for new ways to improve. We invest in research and development to bring you the latest advancements that benefit your business and your customers.",
  },
];

const coreValues = [
  {
    image: trustImage,
    title: "Experience You Can Trust",
    text: "With over a decade in the game, we know what it takes to succeed. Our team combines industry knowledge with technical expertise to deliver exceptional service.",
  },
  {
    image: succeedImage,
    title: "Your Success Matters",
    text: "We prioritize your success by understanding your unique needs and tailoring our services to fit them.",
  },
  {
    image: dataImage,
    title: "Your Data, Secured",
    text: "We prioritize the security of your data with advanced security measures and a reliable infrastructure. This ensures your operations run smoothly and your information stays protected.",
  },
];

const partnerReasons = [
  {
    icon: FaCheckCircle,
    title: "Integrity",
    text: "We believe in honesty and transparency in everything we do. Trust is the foundation of our business.",
  },
  {
    icon: FaCogs,
    title: "Innovation",
    text: "Our platform is built by industry veterans who understand the challenges of managing a sportsbook or casino. It provides all the tools you need in one place, with real-time data, easy-to-use settings, and top-notch security features to keep you competitive.",
  },
  {
    icon: FaHeadset,
    title: "Customer Satisfaction",
    text: "Your happiness is our ultimate goal. We're dedicated to providing exceptional service and support to ensure you win.",
  },
];

export default function About() {
  const { helmet } = useCmsPage("AboutUs", {
    defaultHelmet: {
      title: "About PayPerHeadAgents.com | PPHA",
      description:
        "Learn about PayPerHeadAgents.com, our mission, values, and sportsbook management solutions.",
    },
  });

  return (
    <>
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow="About"
        title="About PayPerHeadAgents.com"
        text="Powerful sportsbook and casino management solutions backed by real industry experience."
      />

      <main className="py-5">
        <Container>
          <Row className="g-4">
            <Col lg={6} className="about-intro">
              <div className="about-intro-card h-100 p-4 p-lg-5">
                <h2 className="about-mission-title">
                  <span>We're{" "}</span>
                  <a href="https://payperheadagents.com/">
                    PayPerHeadAgents.com,
                  </a>
                </h2>
                <p>
                  a team of passionate professionals in the online sportsbook
                  and casino management business since 2008. We know bookmakers
                  face tough competition, so we offer the tools and support you
                  need to thrive.
                </p>
              </div>
            </Col>
            <Col lg={6} className="about-intro">
              <div className="about-intro-card d-flex flex-column justify-content-center h-100 p-4 p-lg-5">
                <h2 className="about-mission-title">
                  <span>Our Mission:</span>
                  Empowering Bookies with Powerful Solutions
                </h2>
                <p>
                  We created a user-friendly platform to streamline your daily
                  tasks, improve your customer experience, and ultimately help
                  your business grow. We understand your challenges and design
                  solutions that address them head-on.
                </p>
              </div>
            </Col>
          </Row>

          <section className="about-section py-5">
            <div className="text-center mx-auto mb-5 about-section-heading">
              <span className="about-eyebrow">What Makes Us Different</span>
              <h2 className="mb-0">
                Built for operators who need more than software
              </h2>
            </div>
            <Row className="g-4">
              {differentiators.map(({ icon: Icon, ...item }) => (
                <Col lg={4} md={6} key={item.title}>
                  <article className="card about-card h-100 p-4">
                    <Icon
                      className="about-icon about-icon--lg mb-4"
                      aria-hidden="true"
                    />
                    <h3 className="h5 fw-bold mb-3">{item.title}</h3>
                    <p className="mb-0">{item.text}</p>
                  </article>
                </Col>
              ))}
            </Row>
          </section>

          <section className="about-section border-top py-5">
            <div className="text-center mx-auto mb-5 about-section-heading">
              <span className="about-eyebrow">Our Core Values</span>
              <h2 className="mb-0">Principles behind every partnership</h2>
            </div>
            <Row className="g-4">
              {coreValues.map((item) => (
                <Col lg={4} md={6} key={item.title}>
                  <article className="card about-card h-100 p-4 text-center">
                    <img
                      className="about-value-image mx-auto mb-4"
                      src={item.image}
                      alt=""
                      aria-hidden="true"
                    />
                    <h3 className="h5 fw-bold mb-3">{item.title}</h3>
                    <p className="mb-0">{item.text}</p>
                  </article>
                </Col>
              ))}
            </Row>
          </section>

          <section className="about-section border-top py-5">
            <div className="text-center mx-auto mb-5 about-section-heading">
              <span className="about-eyebrow">Why Partner With Us?</span>
              <h2 className="mb-0">
                Support, security, and product thinking in one place
              </h2>
            </div>
            <Row className="g-4">
              {partnerReasons.map(({ icon: Icon, ...item }) => (
                <Col lg={4} md={6} key={item.title}>
                  <article className="card about-card h-100 p-4">
                    <Icon className="about-icon mb-4" aria-hidden="true" />
                    <h3 className="h5 fw-bold mb-3">{item.title}</h3>
                    <p className="mb-0">{item.text}</p>
                  </article>
                </Col>
              ))}
            </Row>
          </section>

          <section className="about-ready text-center p-4 p-lg-5 mt-4">
            <h2 className="mb-3">Ready to See How We Can Help?</h2>
            <p className="mx-auto mb-0">
              Explore our platform and see how PayPerHeadAgents.com can
              transform your sportsbook and casino operations. Have questions?
              Don't hesitate to contact us.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
              <Link className="btn btn-primary-action" to="/demo">
                Request A Demo
              </Link>
              <Link className="btn btn-outline-action" to="/contact-us">
                Contact Us
              </Link>
            </div>
          </section>
        </Container>
      </main>

      <CTASection
        title="Build with a team that understands bookmaking."
        text="Start with the platform, service, and operational support your business needs."
        buttonText="Get Started"
        buttonTo="/sign"
      />
    </>
  );
}
