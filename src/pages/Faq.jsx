import { useMemo, useState } from "react";
import { Accordion, Container, Form } from "react-bootstrap";
import {
  FaChevronDown,
  FaHeadphones,
  FaInfoCircle,
  FaRocket,
  FaSearch,
  FaShieldAlt,
  FaTags,
  FaTrophy,
} from "react-icons/fa";
import InternalHeader from "../components/common/InternalHeader.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";
import CTASection from "../components/common/CTASection.jsx";
import ReadyCTA from "../components/common/ReadyCTA.jsx";

const faqSections = [
  {
    id: "general",
    title: "General Information",
    icon: FaInfoCircle,
    questions: [
      {
        question: "What is Pay Per Head?",
        answer:
          "Pay Per Head (PPH) is a service that provides bookmakers with the tools and software needed to manage their sportsbook operations. This includes managing player accounts, betting lines, and reports, allowing bookies to focus on growing their business.",
      },
      {
        question: "How does Pay Per Head work?",
        answer:
          "With a PPH service, bookmakers pay a fixed fee per active player each week. In return, they receive access to a fully managed online sportsbook platform, customer support, and other essential tools to run their business efficiently.",
      },
    ],
  },
  {
    id: "services",
    title: "Services Offered",
    icon: FaTrophy,
    questions: [
      {
        question: "What services does Pay Per Head Agents offer?",
        answer:
          "Our services and features include a robust sportsbook platform, live betting, casino games, racebook, reporting tools, and experienced customer support. Our goal is to provide bookmakers with everything they need to succeed in the competitive world of sports betting.",
      },
      {
        question: "Can I customize the betting lines and limits for my players?",
        answer:
          "Yes, our platform allows you to fully customize betting lines, limits, and player profiles to suit your specific needs and preferences.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing and Plans",
    icon: FaTags,
    questions: [
      {
        question: "How much does the Pay Per Head service cost?",
        answer:
          "Our pricing is competitive and based on a per-player basis. The per head fee will vary depending on the number of active players and the specific features you require. For further details about our pricing you may contact our customer support department at any time.",
      },
      {
        question: "Are there any hidden fees?",
        answer:
          "No, we believe in transparent pricing. You will only pay the agreed-upon fee per active player each week, with no hidden charges.",
      },
    ],
  },
  {
    id: "support",
    title: "Technical and Customer Support",
    icon: FaHeadphones,
    questions: [
      {
        question: "What kind of customer support do you provide?",
        answer: (
          <>
            We offer experienced customer support to ensure you and your players receive assistance whenever needed. Our support team is available via phone at{" "}
            <a href="tel://1-888-774-2238">1-888-774-2238</a>, email at{" "}
            <a href="mailto:support@payperheadagents.com">support@payperheadagents.com</a>, and live chat on our website.
          </>
        ),
        searchText:
          "We offer experienced customer support to ensure you and your players receive assistance whenever needed. Our support team is available via phone at 1-888-774-2238, email at support@payperheadagents.com, and live chat on our website.",
      },
      {
        question: "Is the platform mobile-friendly?",
        answer:
          "Yes, our platform is fully responsive, allowing your players to place bets and manage their accounts from their smartphones or tablets.",
      },
    ],
  },
  {
    id: "security",
    title: "Security and Reliability",
    icon: FaShieldAlt,
    questions: [
      {
        question: "How secure is the platform?",
        answer:
          "Security is a top priority for us. Our platform uses advanced encryption and security protocols to ensure the protection of all data and transactions.",
      },
      {
        question: "What measures do you take to ensure reliability?",
        answer:
          "We utilize state-of-the-art servers and infrastructure to guarantee high availability and reliability. Our system is designed to handle high volumes of traffic and provide your players with a positive experience.",
      },
    ],
  },
  {
    id: "getting-started",
    title: "Getting Started",
    icon: FaRocket,
    questions: [
      {
        question: "How do I sign up for the Pay Per Head service?",
        answer: (
          <>
            Signing up is easy. Simply fill out the{" "}
            <a className="text-reset fw-bold" href="https://payperheadagents.com/signin">
              registration form
            </a>{" "}
            on our website. Once your account is set up, you can start managing your sportsbook right away.
          </>
        ),
        searchText:
          "Signing up is easy. Simply fill out the registration form on our website. Once your account is set up, you can start managing your sportsbook right away.",
      },
      {
        question: "Is there a demo available?",
        answer: (
          <>
            Yes, we offer a demo of our platform so you can see firsthand how it works and how it can benefit your business. Fill out our{" "}
            <a className="text-reset fw-bold" href="https://payperheadagents.com/demo">
              Request a Demo
            </a>{" "}
            form, and one of our representatives will send you the login credentials so you can check out our agent and customer backends.
          </>
        ),
        searchText:
          "Yes, we offer a demo of our platform so you can see firsthand how it works and how it can benefit your business. Fill out our Request a Demo form, and one of our representatives will send you the login credentials so you can check out our agent and customer backends.",
      },
    ],
  },
];

export default function Faq() {
  const [activeSection, setActiveSection] = useState("all");
  const [isMobileSectionsOpen, setIsMobileSectionsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { helmet } = useCmsPage("faq", {
    defaultHelmet: {
      title: "FAQs | PPHA",
      description: "Frequently asked questions for PPHA.",
    },
  });

  const visibleSections = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const sections =
      activeSection === "all"
        ? faqSections
        : faqSections.filter((section) => section.id === activeSection);

    if (!normalizedSearch) {
      return sections;
    }

    return sections
      .map((section) => ({
        ...section,
        questions: section.questions.filter((item) => {
          const answerText = item.searchText || item.answer;
          return `${section.title} ${item.question} ${answerText}`
            .toLowerCase()
            .includes(normalizedSearch);
        }),
      }))
      .filter((section) => section.questions.length > 0);
  }, [activeSection, searchTerm]);

  const hasResults = visibleSections.some((section) => section.questions.length > 0);
  const activeSectionLabel =
    activeSection === "all"
      ? "All Sections"
      : faqSections.find((section) => section.id === activeSection)?.title || "All Sections";

  const handleSectionChange = (sectionId) => {
    setActiveSection(sectionId);
    setIsMobileSectionsOpen(false);
  };

  return (
    <>
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow="FAQs"
        title="Frequently Asked Questions"
        text="Find clear answers about our sportsbook platform, support, pricing, and account setup."
      />
      <section className="content-section">
        <Container>
          <div className="faq-layout">
            <aside className="faq-sidebar" aria-label="FAQ sections">
              <div className="faq-search">
                <FaSearch aria-hidden="true" />
                <Form.Control
                  aria-label="Search frequently asked questions"
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search FAQs"
                  type="search"
                  value={searchTerm}
                />
              </div>
              <button
                aria-expanded={isMobileSectionsOpen}
                className="faq-mobile-toggle"
                onClick={() => setIsMobileSectionsOpen((isOpen) => !isOpen)}
                type="button"
              >
                <span>{activeSectionLabel}</span>
                <FaChevronDown aria-hidden="true" />
              </button>
              <nav className={`faq-tabs ${isMobileSectionsOpen ? "is-open" : ""}`}>
                <button
                  className={`${activeSection === "all" ? "active" : ""} d-none d-lg-block`}
                  onClick={() => handleSectionChange("all")}
                  type="button"
                >
                  All Sections
                </button>
                {faqSections.map((section) => {
                  const Icon = section.icon;

                  return (
                    <button
                      className={activeSection === section.id ? "active" : ""}
                      key={section.id}
                      onClick={() => handleSectionChange(section.id)}
                      type="button"
                    >
                      <Icon aria-hidden="true" />
                      <span>{section.title}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            <div className="faq-content">
              {hasResults ? (
                visibleSections.map((section) => {
                  const Icon = section.icon;

                  return (
                    <div className="faq-section" key={section.id}>
                      <div className="faq-section-heading">
                        <Icon aria-hidden="true" />
                        <h2>{section.title}</h2>
                      </div>
                      <Accordion className="faq-list">
                        {section.questions.map((item, index) => (
                          <Accordion.Item eventKey={`${section.id}-${index}`} key={item.question}>
                            <Accordion.Header>Q: {item.question}</Accordion.Header>
                            <Accordion.Body>
                              <strong>A:</strong> {item.answer}
                            </Accordion.Body>
                          </Accordion.Item>
                        ))}
                      </Accordion>
                    </div>
                  );
                })
              ) : (
                <div className="faq-empty">
                  <h2>No FAQs found</h2>
                  <p>Try another keyword or choose a different section.</p>
                </div>
              )}
            </div>
          </div>
          <ReadyCTA className="mt-4" />
        </Container>
      </section>
      <CTASection
        title="Build with a team that understands bookmaking."
        text="Start with the platform, service, and operational support your business needs."
        buttonText="Get Started"
        buttonTo="/sign"
      />
    </>
  );
}
