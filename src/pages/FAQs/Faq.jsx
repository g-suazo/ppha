import { useMemo, useState, useEffect, useRef } from "react";
import { Container, Form } from "react-bootstrap";
import {
  FaInfoCircle,
  FaRocket,
  FaShieldAlt,
  FaTags,
  FaTrophy,
  FaHeadphones,
  FaSearch,
  FaPlus,
} from "react-icons/fa";
import gsap from "gsap";
import InternalHeader from "../../components/common/InternalHeader.jsx";
import PageHelmet from "../../components/common/PageHelmet.jsx";
import useCmsPage from "../../hooks/useCmsPage.js";
import ReadyCTA from "../../components/common/ReadyCTA.jsx";

const faqSections = [
  {
    id: "general",
    title: "General Information",
    navTitle: "General Info",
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
    navTitle: "Services",
    icon: FaTrophy,
    questions: [
      {
        question: "What services does Pay Per Head Agents offer?",
        answer:
          "Our services and features include a robust sportsbook platform, live betting, casino games, racebook, reporting tools, and experienced customer support. Our goal is to provide bookmakers with everything they need to succeed in the competitive world of sports betting.",
      },
      {
        question:
          "Can I customize the betting lines and limits for my players?",
        answer:
          "Yes, our platform allows you to fully customize betting lines, limits, and player profiles to suit your specific needs and preferences.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing and Plans",
    navTitle: "Pricing",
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
    navTitle: "Support",
    icon: FaHeadphones,
    questions: [
      {
        question: "What kind of customer support do you provide?",
        answer: (
          <>
            We offer experienced customer support to ensure you and your players
            receive assistance whenever needed. Our support team is available
            via phone at <a href="tel://1-888-774-2238">1-888-774-2238</a>,
            email at{" "}
            <a href="mailto:support@payperheadagents.com">
              support@payperheadagents.com
            </a>
            , and live chat on our website.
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
    navTitle: "Security",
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
    navTitle: "Get Started",
    icon: FaRocket,
    questions: [
      {
        question: "How do I sign up for the Pay Per Head service?",
        answer: (
          <>
            Signing up is easy. Simply fill out the{" "}
            <a
              className="text-reset fw-bold"
              href="/get-started"
            >
              registration form
            </a>{" "}
            on our website. Once your account is set up, you can start managing
            your sportsbook right away.
          </>
        ),
        searchText:
          "Signing up is easy. Simply fill out the registration form on our website. Once your account is set up, you can start managing your sportsbook right away.",
      },
      {
        question: "Is there a demo available?",
        answer: (
          <>
            Yes, we offer a demo of our platform so you can see firsthand how it
            works and how it can benefit your business. Fill out our{" "}
            <a
              className="text-reset fw-bold"
              href="https://payperheadagents.com/demo"
            >
              Request a Demo
            </a>{" "}
            form, and one of our representatives will send you the login
            credentials so you can check out our agent and customer backends.
          </>
        ),
        searchText:
          "Yes, we offer a demo of our platform so you can see firsthand how it works and how it can benefit your business. Fill out our Request a Demo form, and one of our representatives will send you the login credentials so you can check out our agent and customer backends.",
      },
    ],
  },
];

function FaqItem({ item, renderHtml }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    if (animationRef.current) animationRef.current.kill();

    if (isOpen) {
      animationRef.current = gsap.fromTo(
        contentRef.current,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.5,
          ease: "expo.out",
          clearProps: "height",
        },
      );
    } else {
      animationRef.current = gsap.to(contentRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: "expo.in",
      });
    }

    return () => {
      if (animationRef.current) animationRef.current.kill();
    };
  }, [isOpen]);

  return (
    <div className={`accordion-item ${isOpen ? "is-active" : ""}`}>
      <button
        className="accordion-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span dangerouslySetInnerHTML={renderHtml(item.question)} />
        <div className="plus-icon">
          <FaPlus aria-hidden="true" />
        </div>
      </button>
      <div
        className="accordion-content"
        ref={contentRef}
        style={{ height: 0, opacity: 0 }}
      >
        <div className="content-inner">
          <strong>A:</strong>{" "}
          <span dangerouslySetInnerHTML={renderHtml(item.answer)} />
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [activeSection, setActiveSection] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const sidebarRef = useRef(null);
  const pointerRef = useRef(null);
  const tabsRef = useRef(null);
  const pointerAnimRef = useRef(null);

  const { getBlocks, getText, helmet, renderHtml } = useCmsPage(
    "FrequentlyAskedQuestions",
    {
      defaultHelmet: {
        title: "FAQs | Pay Per Head Agents",
        description: "Frequently asked questions for PPHA.",
      },
    },
  );

  const divs = getBlocks("div");
  const h1 = getBlocks("h1");
  const h2 = getBlocks("h2");
  const h4 = getBlocks("h4");
  const h5 = getBlocks("h5");
  const p = getBlocks("p");

  const cmsFaqSections = useMemo(
    () =>
      faqSections.map((section, sectionIndex) => ({
        ...section,
        title: h2[sectionIndex]?.content || section.title,
        navTitle: getText(h2[sectionIndex]?.content) || section.navTitle,
        questions: section.questions.map((item, questionIndex) => {
          const contentIndex = sectionIndex * 2 + questionIndex;

          return {
            ...item,
            question: h5[contentIndex]?.content || item.question,
            answer: p[contentIndex]?.content || item.searchText || item.answer,
            searchText: getText(p[contentIndex]?.content) || item.searchText,
          };
        }),
      })),
    [getText, h2, h5, p],
  );

  const visibleSections = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const sections =
      activeSection === "all"
        ? cmsFaqSections
        : cmsFaqSections.filter((section) => section.id === activeSection);

    if (!normalizedSearch) {
      return sections;
    }

    return sections
      .map((section) => ({
        ...section,
        questions: section.questions.filter((item) => {
          const answerText = item.searchText || getText(item.answer);
          return `${getText(section.title)} ${getText(item.question)} ${answerText}`
            .toLowerCase()
            .includes(normalizedSearch);
        }),
      }))
      .filter((section) => section.questions.length > 0);
  }, [activeSection, cmsFaqSections, getText, searchTerm]);

  const hasResults = visibleSections.some(
    (section) => section.questions.length > 0,
  );

  useEffect(() => {
    const updatePointer = (immediate = false) => {
      if (!tabsRef.current || !pointerRef.current || !sidebarRef.current) {
        gsap.to(pointerRef.current, { opacity: 0, duration: 0.3 });
        return;
      }

      const activeButton = tabsRef.current.querySelector(`button.active`);
      if (activeButton) {
        const rect = activeButton.getBoundingClientRect();
        const sidebarRect = sidebarRef.current.getBoundingClientRect();
        const relativeTop = rect.top - sidebarRect.top + rect.height / 2;

        if (pointerAnimRef.current) pointerAnimRef.current.kill();

        pointerAnimRef.current = gsap.to(pointerRef.current, {
          top: relativeTop,
          opacity: 1,
          duration: immediate ? 0 : 0.6,
          ease: "expo.out",
        });
      }
    };

    const timeout = setTimeout(() => updatePointer(true), 150);

    const handleResize = () => updatePointer(true);
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("resize", handleResize);
      if (pointerAnimRef.current) pointerAnimRef.current.kill();
    };
  }, [activeSection]);

  return (
    <div className="faq-page-wrapper">
      <PageHelmet helmet={helmet} />
      <InternalHeader
        eyebrow={getText(divs[0]?.content) || "FAQs"}
        title={getText(h1[0]?.content) || "Frequently Asked Questions"}
      />
      <section className="content-section reveal-section">
        <Container>
          <div className="faq-layout reveal-animate">
            <aside className="faq-sidebar" ref={sidebarRef}>
              <div className="vertical-divider" aria-hidden="true"></div>
              <div
                className="active-pointer"
                ref={pointerRef}
                style={{ opacity: 0 }}
                aria-hidden="true"
              ></div>
              <nav className="faq-tabs d-none d-lg-block" ref={tabsRef}>
                <button
                  className={activeSection === "all" ? "active" : ""}
                  onClick={() => setActiveSection("all")}
                  type="button"
                >
                  <span>All Sections</span>
                </button>
                {cmsFaqSections.map((section) => (
                  <button
                    className={activeSection === section.id ? "active" : ""}
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    type="button"
                  >
                    <span>{section.navTitle}</span>
                  </button>
                ))}
              </nav>
            </aside>

            <div className="faq-content">
              <div className="editorial-search">
                <Form.Control
                  aria-label="Search FAQs"
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder={
                    getText(p[13]?.content) || "What are you looking for?"
                  }
                  type="search"
                  value={searchTerm}
                />
                <FaSearch className="search-icon" />
              </div>

              {hasResults ? (
                visibleSections.map((section) => (
                  <div className="faq-section reveal-animate" key={section.id}>
                    <div className="section-heading-row">
                      <span
                        className="section-label"
                        dangerouslySetInnerHTML={renderHtml(section.title)}
                      />
                    </div>
                    <div className="editorial-accordion">
                      {section.questions.map((item, index) => (
                        <FaqItem
                          key={`${section.id}-${index}`}
                          item={item}
                          renderHtml={renderHtml}
                        />
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="faq-empty">
                  <h2>No FAQs found</h2>
                  <p>Try another keyword or choose a different section.</p>
                </div>
              )}
            </div>
          </div>
          <ReadyCTA
            className="ready-cta-modern reveal-animate"
            title={getText(h2[6]?.content)}
            text={getText(p[12]?.content)}
            primaryText={getText(h4[0]?.content)}
            secondaryText={getText(h4[1]?.content)}
          />
        </Container>
      </section>
    </div>
  );
}
