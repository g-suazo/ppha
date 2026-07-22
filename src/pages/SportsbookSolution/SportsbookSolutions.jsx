import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import FeatureHero from "../../components/common/FeatureHero.jsx";
import SectionHeading from "../../components/common/SectionHeading.jsx";
import featurepphaHero from "../../assets/features-hero/ppha-sportsbook.png";
import propsImage from "../../assets/bg-sports/props.png";
import sportBetImage from "../../assets/bg-sports/sport-bet.png";
import callImg from "../../assets/bg-sports/callcenter.jpg";
import businessPeopleImg from "../../assets/bg-sports/business-people.jpg";
import mobileBetImg from "../../assets/bg-sports/ppha-mobile.jpg";
import worldLang from "../../assets/bg-sports/world.jpg";

import { IoMdContact, IoMdChatbubbles } from "react-icons/io";
import {
  FaChartLine,
  FaChevronDown,
  FaMobileAlt,
  FaShieldAlt,
  FaSlidersH,
  FaTachometerAlt,
  FaUserShield,
  FaUsersCog,
} from "react-icons/fa";

import CTASports from "../../components/common/CTASports.jsx";
import ContactInfo from "../../components/common/ContactInfo.jsx";
import PageHelmet from "../../components/common/PageHelmet.jsx";
import useCmsPage from "../../hooks/useCmsPage.js";

function getImageSrc(image, fallbackImage) {
  return image?.url || image?.src || image?.content || fallbackImage;
}

function findCmsImage(images, altText, fallbackIndex) {
  const expectedAlt = String(altText).trim().toLowerCase();

  return (
    images.find(
      (image) => String(image?.alt || "").trim().toLowerCase() === expectedAlt,
    ) || images[fallbackIndex]
  );
}

function splitFeatureCopy(value = "") {
  const content = String(value).replace(/\s+/g, " ").trim();
  const firstSentenceEnd = content.indexOf(". ");

  if (firstSentenceEnd === -1) return { preview: content, description: "" };

  return {
    preview: content.slice(0, firstSentenceEnd + 1),
    description: content.slice(firstSentenceEnd + 2),
  };
}


const sportsbookFeatures = [
  {
    title: "Live Betting",
    preview:
      "Boost your sports betting offerings with our dynamic live betting platform.",
    description:
      "This feature empowers players to place wagers throughout an event, keeping them engaged and maximizing the excitement. With live odds that update continuously, your bettors can react to the action as it happens, adding a new dimension of strategy and immediacy to their experience",
    imageAlt: "Live betting platform",
    visualType: "interface",
  },
  {
    title: "Proposition Bets (Props)",
    preview:
      "Broaden your players' betting options with a wide array of proposition bets.",
    description:
      "From predicting individual player performance to forecasting specific game outcomes, our props provide diverse betting opportunities that cater to every type of bettor. This feature not only enriches the betting experience, but also attracts more players looking for varied wagering options.",
    image: propsImage,
    imageAlt: "Proposition bets builder",
    visualType: "interface",
  },
  {
    title: "Odds on Major League and International Sports",
    preview: "Offer your players the best in sports betting",
    description:
      "with competitive odds across all major league sports, including the NFL, NBA, MLB, NHL, and more. Our platform also covers a comprehensive range of international events, ensuring your players can access a global array of betting options. This extensive coverage means your sportsbook remains relevant and exciting, regardless of the season or sport.",
    visualType: "interface",
  },
  {
    title: "Sharp Lines",
    preview: "Provide your customers with the sharpest lines in the industry.",
    description:
      "Our advanced technology and experienced team ensure that you offer the most competitive and accurate odds, enhancing your reputation and attracting serious bettors.",
    image: sportBetImage,
    imageAlt: "Sports betting platform with sharp lines",
    visualType: "interface",
  },
  {
    title: "Multilingual Call Center",
    preview:
      "Support your players clearly in Vietnamese, Chinese, English, and Spanish.",
    description:
      "Deliver exceptional customer service with our multilingual call center. Our professional agents are equipped to assist your players in their preferred language, supporting Vietnamese, Chinese, English, and Spanish. This feature ensures clear communication and superior support, enhancing player satisfaction and loyalty.",
    image: worldLang,
    imageAlt: "Multilingual call center agents",
    visualType: "photo",
  },
  {
    title: "Mobile Betting",
    preview:
      "Stay ahead in the mobile-first world with our cutting-edge mobile betting platform.",
    description:
      "Designed for responsiveness and ease of use, our mobile-friendly interface allows your players to place bets anytime, anywhere. Whether using a smartphone or tablet, your players will enjoy a seamless and intuitive betting experience on the go.",
    image: mobileBetImg,
    imageAlt: "Player using a mobile betting platform",
    visualType: "photo",
  },
];

function FeatureArtwork({ feature }) {
  return (
    <img
      src={feature.image}
      alt={feature.imageAlt}
      className={`feature-showcase__image feature-showcase__image--${feature.visualType}`}
    />
  );
}

export default function SportsbookSolutions() {
  const cmsPage = useCmsPage("BasicPage", {
    title: "Sportsbook Solutions",
    defaultHelmet: {
      title: "Sportsbook Solutions | PPHA",
      description:
        "Explore PPHA sportsbook software, live betting, management tools, and risk controls.",
    },
  });

  const { helmet, getBlocks, renderHtml } = cmsPage;

  const h1 = getBlocks("h1");
  const h2 = getBlocks("h2");
  const h3 = getBlocks("h3");
  const h5 = getBlocks("h5");
  const p = getBlocks("p");
  const divs = getBlocks("div");
  const imgs = getBlocks("img");

  const [openCard, setOpenCard] = useState(0);
  const [activeManagementTool, setActiveManagementTool] = useState(0);
  const [expandedRiskItem, setExpandedRiskItem] = useState(null);

  const features = sportsbookFeatures
    .map((feature, index) => {
      const copy = splitFeatureCopy(p[index]?.content);
      const cmsImages = {
        0: findCmsImage(imgs, "Live Bet", 4),
        1: findCmsImage(imgs, "Props Builder", 1),
        2: findCmsImage(imgs, "Major Leagues", 3),
        3: findCmsImage(imgs, "Sports Bet", 2),
        4: findCmsImage(imgs, "Language", 5),
        5: findCmsImage(imgs, "Mobile", 6),
      };

      return {
        ...feature,
        title: h5[index]?.content || "",
        preview: copy.preview,
        description: copy.description,
        image: getImageSrc(cmsImages[index], feature.image),
        imageAlt: cmsImages[index]?.alt || feature.imageAlt,
      };
    })
    .filter((feature) => feature.title && (feature.preview || feature.description));

  const managementTools = [
    {
      icon: FaTachometerAlt,
      title: "User-Friendly Dashboard",
      label: "User Dashboard",
      metric: "360",
      unit: "view",
      text: "Our user-oriented dashboard is the command center for your sportsbook. With its clean and easy-to-navigate interface, you can quickly access an all-encompassing view of your operations. This includes managing player accounts, tracking betting activity, and generating detailed reports. Whether you need to update account details, monitor active bets, or review financial transactions, our dashboard puts all the information you need at your fingertips.",
    },
    {
      icon: FaChartLine,
      title: "Real-Time Data",
      label: "Real-Time Data",
      metric: "24/7",
      unit: "live",
      text: "Stay ahead of the game with access to up-to-the-minute data on betting lines, player activity, and financial transactions. Our real-time analytics ensure you are always informed about the latest developments in your sportsbook. This allows you to make timely decisions, adjust betting lines, and respond to player behavior as it happens. With our real-time data, you can optimize your operations, manage risks more effectively, and enhance the player experience.",
    },
    {
      icon: FaSlidersH,
      title: "Custom Betting Options",
      label: "Custom Betting",
      metric: "100+",
      unit: "markets",
      text: "Give your players the best betting experience with our wide range of customizable betting options. Whether they prefer live betting, props, parlays, or other types of wagers, our platform supports it all. You can tailor the betting options to meet your players' preferences, ensuring they have the choices they want. By offering a diverse array of betting types, you can attract more players and keep them engaged, enhancing their satisfaction and loyalty.",
    },
    {
      icon: FaMobileAlt,
      title: "Mobile Compatibility",
      label: "Mobile Control",
      metric: "Any",
      unit: "device",
      text: "Manage your sportsbook seamlessly with our mobile-compatible platform, designed for on-the-go convenience. Enjoy full functionality and control from any device, whether it's a smartphone or tablet. Our responsive design ensures a user-friendly experience across different screen sizes, allowing you to stay connected and manage operations efficiently. Whether you're checking odds, managing bets, or analyzing reports, our mobile interface offers intuitive navigation and real-time access to key features, ensuring you can stay productive and responsive to your business needs wherever you are.",
    },
  ].map((tool, index) => ({
    ...tool,
    title: h5[index + 6]?.content || tool.title,
    label: h5[index + 6]?.content || tool.label,
    text: p[index + 6]?.content || tool.text,
  }));

  const supportItems = [
    {
      icon: <IoMdContact />,
      title: "Dedicated Support Team",
      text: "Our dedicated support team is committed to providing comprehensive assistance whenever needed. Whether you require technical support, operational guidance, or have general inquiries, our experienced team is available during our business hours to ensure your needs are met promptly and professionally.",
    },
    {
      icon: <IoMdChatbubbles />,
      title: "Live Chat Support",
      text: "Access immediate assistance through our live chat service. Our experienced support agents are on standby to offer quick and practical solutions to your queries. Whether you have questions about our platform's features, need help navigating your account, or require troubleshooting, our live chat support ensures you receive timely assistance to keep your operations running smoothly.",
    },
  ].map((item, index) => ({
    ...item,
    title: h5[index + 10]?.content || "",
    text: p[index + 10]?.content || "",
  })).filter((item) => item.title.trim() && item.text.trim());

  const riskItems = [
    {
      id: "automated-risk-controls",
      icon: FaShieldAlt,
      title: "Automated Risk Controls",
      summary: "Set limits, monitor exposure, and adjust lines as action moves.",
      text: "Implement efficient automated risk management protocols to shield your sportsbook from potential losses. Our system allows you to set precise limits, continuously monitor exposure, and adjust betting lines based on real-time data. These automated controls help you manage risk proactively, ensuring your operations remain balanced and profitable even during high-stakes periods.",
    },
    {
      id: "fraud-detection",
      icon: FaUserShield,
      title: "Fraud Detection",
      summary: "Spot suspicious activity early with pattern-based protection.",
      text: "Protect your sportsbook with our convenient detection tools. These advanced systems are designed to identify and prevent suspicious activities before they impact your business. Our reliable security measures continuously analyze betting patterns and transactions, enabling you to detect and address any anomalies quickly. By avoiding fraudulent behavior, you can maintain the integrity and trustworthiness of your sportsbook.",
    },
    {
      id: "player-management",
      icon: FaUsersCog,
      title: "Player Management",
      summary: "Track player behavior, set limits, and tailor promotions.",
      text: "Streamline the management of your player base with our comprehensive player management system. This powerful tool lets you track player performance, set customized betting limits, and offer tailored promotions to enhance player engagement and loyalty. By efficiently managing your players, you can provide a personalized experience that keeps them returning while maintaining control over your sportsbook’s risk exposure.",
    },
  ].map((item, index) => ({
    ...item,
    title: h5[index + 12]?.content || item.title,
    text: p[index + 12]?.content || item.text,
  }));

  return (
    <>
      <PageHelmet helmet={helmet} />
      <FeatureHero
        title={h1[0]?.content || ""}
        buttonText={divs[0]?.content || "Get Started Now!"}
        image={getImageSrc(imgs[0], featurepphaHero)}
        imageAlt={imgs[0]?.alt || ""}
      />

      <div className="mt-5 reveal-section reveal-animate">
        <SectionHeading
          eyebrow={divs[1]?.content || ""}
          title={h2[0]?.content || ""}
          text={divs[2]?.content || ""}
        />
      </div>

      <section className="sportsbook-tools">
        <div>
          <Container className="my-5 py-5 reveal-section reveal-animate">
            <h3
              className="section-title sportsbook-features__subtitle mb-5 my-lg-5 text-center"
              dangerouslySetInnerHTML={renderHtml(h3[0]?.content || "")}
            />

            <div className="feature-showcase pt-0 pt-lg-5 mt-5">
              {features.map((feature, index) => {
                const isOpen = openCard === index;
                const contentId = `sportsbook-feature-${index}`;

                return (
                  <article
                    className={`feature-showcase__item${
                      isOpen ? " is-open" : ""
                    }`}
                    key={feature.title}
                  >
                    <button
                      className="feature-showcase__trigger"
                      type="button"
                      aria-controls={contentId}
                      aria-expanded={isOpen}
                      onClick={() => setOpenCard(isOpen ? null : index)}
                    >
                      <span>{feature.title}</span>
                      <span className="feature-showcase__line" />
                    </button>

                    {isOpen && (
                      <div
                        className="feature-showcase__panel"
                        id={contentId}
                      >
                        <Row className="align-items-center g-4 g-lg-5">
                          <Col xs={12} lg={5}>
                            <div className="feature-showcase__copy">
                              <p className="feature-showcase__quote">
                                {feature.preview}
                              </p>
                              <p>{feature.description}</p>
                            </div>
                          </Col>

                          <Col xs={12} lg={7}>
                            <div className="feature-showcase__visual">
                              <FeatureArtwork feature={feature} />
                            </div>
                          </Col>
                        </Row>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </Container>
        </div>

        <div
          className="tools-panel-wrap"
          style={{
            "--tools-panel-bg": `url(${getImageSrc(
              findCmsImage(imgs, "Background Management Tools", 7),
              businessPeopleImg,
            )})`,
          }}
        >
          <Container className="tools-panel reveal-section reveal-animate">
            <h3
              className="section-title sportsbook-features__subtitle mb-4 my-lg-5 text-center"
              dangerouslySetInnerHTML={renderHtml(h2[1]?.content || "")}
            />

            <Row className="align-items-center g-5">
              <Col xs={12} lg={5}>
                <div className="tools-command-copy">
                  <span className="section-kicker tools-command-copy__kicker">
                    Command Center
                  </span>
                  <p
                    dangerouslySetInnerHTML={renderHtml(divs[3]?.content || "")}
                  />

                  <div
                    className="tools-command-list"
                    aria-label="Management tools"
                  >
                    {managementTools.map((item, index) => {
                      const isActive = activeManagementTool === index;

                      return (
                        <button
                          className={`tools-command-item${
                            isActive ? " is-active" : ""
                          }`}
                          key={`management-tool-${index}`}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveManagementTool(index)}
                          onMouseEnter={() => setActiveManagementTool(index)}
                        >
                          <span className="tools-command-item__line" />
                          <span className="tools-command-item__icon">
                            <item.icon aria-hidden="true" />
                          </span>
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Col>

              <Col xs={12} lg={7}>
                <div className="tools-command-screen">
                  <div className="tools-command-screen__chrome">
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className="tools-command-screen__hero">
                    <span className="tools-command-screen__eyebrow">
                      Live Ops
                    </span>
                    <strong>{managementTools[activeManagementTool].metric}</strong>
                    <span>{managementTools[activeManagementTool].unit}</span>
                  </div>

                  <div
                    className="tools-command-screen__grid"
                    aria-label="Management tool metrics"
                  >
                    {managementTools.map((item, index) => {
                      const isActive = activeManagementTool === index;

                      return (
                        <button
                          className={`tools-command-tile${
                            isActive ? " is-active" : ""
                          }`}
                          key={`management-metric-${index}`}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveManagementTool(index)}
                        >
                          <item.icon />
                          <span>{item.metric}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="tools-command-screen__detail">
                    <h4>{managementTools[activeManagementTool].title}</h4>
                    <p>{managementTools[activeManagementTool].text}</p>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>

        <div
          className="support-strip"
          style={{
            "--support-strip-bg": `url(${getImageSrc(
              findCmsImage(imgs, "Customer Service", 8),
              callImg,
            )})`,
          }}
        >
          <Container>
            <section className="support-section mt-5 reveal-section reveal-animate">
              <h3
                className="section-title sportsbook-features__subtitle mb-4 my-lg-5 text-center"
                dangerouslySetInnerHTML={renderHtml(h2[2]?.content || "")}
              />

              <Row className="support-strip__layout align-items-stretch g-4 g-xl-5 mt-5">
                <Col xs={12} lg={5}>
                  <div className="support-strip__visual h-100" />
                </Col>

                <Col xs={12} lg={7}>
                  <div>
                    <div className="support-strip__cards">
                      {supportItems.map((item) => (
                        <div className="support-card" key={item.title}>
                          <div className="support-card__icon">{item.icon}</div>
                          <div>
                            <h4>{item.title}</h4>
                            <p>{item.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Col>
              </Row>
            </section>
          </Container>
        </div>

        <div className="risk-section-wrap py-5">
          <Container>
            <section className="risk-section my-5 reveal-section reveal-animate">
              <h3
                className="section-title sportsbook-features__subtitle my-3 text-center"
                dangerouslySetInnerHTML={renderHtml(h2[3]?.content || "")}
              />
              <p
                className="risk-section__lead accent-copy mx-auto mt-4 mb-0"
                dangerouslySetInnerHTML={renderHtml(divs[4]?.content || "")}
              />

              <div
                className="risk-orbit mx-auto mt-5"
                aria-label="Risk management controls"
              >
                <div className="risk-orbit__radar" aria-hidden="true">
                  <span className="risk-orbit__ray risk-orbit__ray--top" />
                  <span className="risk-orbit__ray risk-orbit__ray--left" />
                  <span className="risk-orbit__ray risk-orbit__ray--right" />
                </div>
                <div className="risk-orbit__core" aria-hidden="true">
                  <FaShieldAlt />
                </div>

                {riskItems.map((item, i) => {
                  const isExpanded = expandedRiskItem === i;

                  return (
                    <button
                      className={`risk-orbit-card risk-orbit-card--${i + 1} p-4 text-start${
                        isExpanded ? " is-expanded" : ""
                      }`}
                      key={item.id}
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedRiskItem(isExpanded ? null : i)
                      }
                    >
                      <h4>{item.title}</h4>
                      <p>{isExpanded ? item.text : item.summary}</p>
                      <span className="risk-orbit-card__action" aria-hidden="true">
                        {isExpanded ? "Hide details" : "View details"}
                        <FaChevronDown />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </Container>
        </div>
      </section>


      <CTASports />

      <ContactInfo text="If you have any questions or need further information, don't hesitate to contact us. Our team is here to help you make the most of our sportsbook solutions." />
    </>
  );
}
