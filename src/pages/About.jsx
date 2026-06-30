import { createElement, useEffect, useRef } from "react";
import { Col, Container, Row } from "react-bootstrap";
import {
  FaCheckCircle,
  FaCogs,
  FaHeadset,
  FaLightbulb,
  FaMobileAlt,
  FaShieldAlt,
} from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import CTASection from "../components/common/CTASection.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import ReadyCTA from "../components/common/ReadyCTA.jsx";
import InternalHeader from "../components/common/InternalHeader.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

// Assets
import dataImage from "../assets/about/three_data.jpg";
import succeedImage from "../assets/about/two_succeed.jpg";
import trustImage from "../assets/about/one_trust.jpg";

gsap.registerPlugin(ScrollTrigger);

const differentiators = [
  {
    icon: FaHeadset,
    title: "Real People, Real Support",
    text: "Our industry experts are always available to answer your questions, provide technical help, or share best practices. We're here to guide you every step of the way.",
  },
  {
    icon: FaMobileAlt,
    title: "User-Friendly Platform",
    text: "Our platform is built by industry veterans who understand the challenges of managing a sportsbook. It provides all the tools you need in one place, with real-time data and easy settings.",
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
    text: "We prioritize your success by understanding your unique needs and tailoring our services to fit them. When you grow, we grow.",
  },
  {
    image: dataImage,
    title: "Your Data, Secured",
    text: "We prioritize the security of your data with advanced security measures and a reliable infrastructure. This ensures your operations run smoothly.",
  },
];

const partnerReasons = [
  {
    icon: FaShieldAlt,
    title: "Integrity",
    text: "We believe in honesty and transparency in everything we do. Trust is the foundation of our business and our relationships.",
  },
  {
    icon: FaCogs,
    title: "Innovation",
    text: "Our platform is built by veterans who understand the challenges. We provide all the tools you need in one place, with real-time data.",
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

  const rootRef = useRef(null);

  useEffect(() => {
    // Lenis Smooth Scroll
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      // Hero Animation
      gsap.fromTo(
        ".hero-animate",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power4.out",
          delay: 0.3,
        }
      );

      // Reveal Sections
      const revealSections = document.querySelectorAll(".reveal-section");
      revealSections.forEach((section) => {
        const revealElements = section.querySelectorAll(".reveal-animate");
        
        // Set initial state
        gsap.set(revealElements, { y: 50, opacity: 0 });

        gsap.to(revealElements, {
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "expo.out",
        });
      });
    }, rootRef);

    return () => {
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <div className="about-page-modern" ref={rootRef}>
      <PageHelmet helmet={helmet} />

      {/* Hero Section */}
      <InternalHeader
        eyebrow="About the Industry Leader"
        title="PayPerHeadAgents.com"
        text="Powerful sportsbook and casino management solutions backed by real industry experience since 2008."
      />

      {/* Asymmetric Story Section (The "Minimal" look) */}
      <section id="who-we-are" className="story-asymmetric reveal-section">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={7} className="order-2 order-lg-1">
              <div className="asymmetric-grid">
                <div className="story-block glass-box reveal-animate">
                  <h3 className="h4 fw-bold mb-3">
                    <span className="text-red">We're</span> Experts
                  </h3>
                  <p className="text-muted-light">
                    A team of passionate professionals in the online sportsbook
                    and casino management business since 2008. We know
                    bookmakers face tough competition, so we offer the tools and
                    support you need to thrive.
                  </p>
                </div>
                <div className="story-block glass-box offset-block reveal-animate">
                  <h3 className="h4 fw-bold mb-3">
                    <span className="text-red">Our</span> Mission
                  </h3>
                  <p className="text-muted-light">
                    Empowering Bookies with Powerful Solutions. We created a
                    user-friendly platform to streamline your daily tasks,
                    improve your customer experience, and ultimately help your
                    business grow.
                  </p>
                </div>
              </div>
            </Col>
            <Col lg={5} className="order-1 order-lg-2">
              <div className="story-intro reveal-animate">
                <h2 className="display-5 fw-black mb-4">
                  Built for operators who need{" "}
                  <span className="text-red fst-italic">more</span> than
                  software
                </h2>
                <div className="story-stats d-flex gap-4 mt-5">
                  <div className="stat-card">
                    <div className="stat-value">15+</div>
                    <div className="stat-label">Years Experience</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">24/7</div>
                    <div className="stat-label">Pro Support</div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Next-Gen Standards (Differentiators) */}
      <section className="standards-grid reveal-section py-section">
        <Container>
          <div className="text-center mb-5 reveal-animate">
            <span className="section-eyebrow">What Makes Us Different</span>
            <h2 className="section-title">Next-Gen Platform Standards</h2>
          </div>
          <Row className="g-4">
            {differentiators.map((item, idx) => (
              <Col lg={4} key={idx} className="reveal-animate">
                <div className="standard-box h-100">
                  <div className="box-icon-container">
                    {createElement(item.icon, { className: "box-icon" })}
                  </div>
                  <h4 className="h5 fw-bold mb-3">{item.title}</h4>
                  <p className="text-muted-light mb-0 small">{item.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Principles Section (Core Values - The "Modern Clean" look) */}
      <section className="principles-circle reveal-section py-section bg-surface-alt">
        <Container>
          <div className="text-center mb-5 reveal-animate">
            <span className="section-eyebrow">Our Core Values</span>
            <h2 className="section-title">Principles behind every partnership</h2>
          </div>
          <Row className="g-5 justify-content-center">
            {coreValues.map((item, idx) => (
              <Col lg={4} md={6} key={idx} className="reveal-animate">
                <div className="principle-card text-center">
                  <div className="principle-img-wrapper">
                    <img src={item.image} alt="" className="principle-img" />
                    <div className="img-border"></div>
                  </div>
                  <h4 className="h5 fw-bold mt-4 mb-3">{item.title}</h4>
                  <p className="text-muted-light small mb-0">{item.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Why Partner Section */}
      <section className="partner-reasons reveal-section py-section">
        <Container>
          <div className="text-center mb-5 reveal-animate">
            <span className="section-eyebrow">Why Partner With Us?</span>
            <h2 className="section-title max-w-700 mx-auto">
              Support, security, and product thinking in one place
            </h2>
          </div>
          <Row className="g-4">
            {partnerReasons.map((item, idx) => (
              <Col lg={4} key={idx} className="reveal-animate">
                <div className="partner-box glass-card h-100">
                  <div className="partner-icon-circle">
                    {createElement(item.icon, { className: "partner-icon" })}
                  </div>
                  <h4 className="h5 fw-bold mb-3">{item.title}</h4>
                  <p className="text-muted-light small mb-0">{item.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Ready to Help CTA */}
      <section className="cta-ready reveal-section py-section">
        <Container>
          <ReadyCTA className="ready-cta-modern glass-box reveal-animate" />
        </Container>
      </section>

      {/* Red Banner CTA */}
      <CTASection
        title="Build with a team that understands bookmaking."
        text="Start with the platform, service, and operational support your business needs."
        buttonText="Get Started"
        buttonTo="/sign"
      />
    </div>
  );
}
