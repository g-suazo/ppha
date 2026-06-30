import { useState } from "react";
import { Button, Card, Col, Collapse, Container, Row } from "react-bootstrap";
import FeatureHero from "../components/common/FeatureHero.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import featurepphaHero from "../assets/features-hero/ppha-sportsbook.png";
import liveBetImage from "../assets/bg-sports/live-bet.png";
import propsImage from "../assets/bg-sports/props.png";
import sportBetImage from "../assets/bg-sports/sport-bet.png";
import callImg from "../assets/bg-sports/callcenter.jpg";
import businessPeopleImg from "../assets/bg-sports/business-people.jpg";
import mobileBetImg from "../assets/bg-sports/ppha-mobile.jpg";
import worldLang from "../assets/bg-sports/world.jpg";

import { IoMdContact, IoMdChatbubbles } from "react-icons/io";
import {
  FaChartLine,
  FaMobileAlt,
  FaShieldAlt,
  FaSlidersH,
  FaTachometerAlt,
  FaUserShield,
  FaUsersCog,
} from "react-icons/fa";

import CTASports from "../components/common/CTASports.jsx";
import ContactInfo from "../components/common/ContactInfo.jsx";

const leagueLogoModules = import.meta.glob(
  "../assets/bg-sports/logos-leagues/*.{svg,png}",
  { eager: true, import: "default" },
);

const leagueLogos = Object.entries(leagueLogoModules).map(([path, src]) => ({
  src,
  alt: path
    .split("/")
    .pop()
    .replace(/\.(svg|png)$/i, "")
    .replaceAll("_", " ")
    .replace(/\s*\([^)]*\)/g, ""),
}));

const sportsbookFeatures = [
  {
    title: "Live Betting",
    preview:
      "Boost your sports betting offerings with our dynamic live betting platform.",
    description:
      "This feature empowers players to place wagers throughout an event, keeping them engaged and maximizing the excitement. With live odds that update continuously, your bettors can react to the action as it happens, adding a new dimension of strategy and immediacy to their experience",
    image: liveBetImage,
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
    visualType: "logos",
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
  if (feature.visualType === "logos") {
    return (
      <div className="sportsbook-card__logos">
        {leagueLogos.slice(0, 10).map((logo) => (
          <span className="sportsbook-card__logo" key={logo.src}>
            <img src={logo.src} alt={logo.alt} />
          </span>
        ))}
      </div>
    );
  }

  return (
    <img
      src={feature.image}
      alt={feature.imageAlt}
      className={`sportsbook-card__image sportsbook-card__image--${feature.visualType}`}
    />
  );
}

export default function SportsbookSolutions() {
  const [openCard, setOpenCard] = useState(null);

  const managementTools = [
    {
      icon: FaTachometerAlt,
      title: "User-Friendly Dashboard",
      text: "Our user-oriented dashboard is the command center for your sportsbook. With its clean and easy-to-navigate interface, you can quickly access an all-encompassing view of your operations. This includes managing player accounts, tracking betting activity, and generating detailed reports. Whether you need to update account details, monitor active bets, or review financial transactions, our dashboard puts all the information you need at your fingertips.",
    },
    {
      icon: FaChartLine,
      title: "Real-Time Data",
      text: "Stay ahead of the game with access to up-to-the-minute data on betting lines, player activity, and financial transactions. Our real-time analytics ensure you are always informed about the latest developments in your sportsbook. This allows you to make timely decisions, adjust betting lines, and respond to player behavior as it happens. With our real-time data, you can optimize your operations, manage risks more effectively, and enhance the player experience.",
    },
    {
      icon: FaSlidersH,
      title: "Custom Betting Options",
      text: "Give your players the best betting experience with our wide range of customizable betting options. Whether they prefer live betting, props, parlays, or other types of wagers, our platform supports it all. You can tailor the betting options to meet your players' preferences, ensuring they have the choices they want. By offering a diverse array of betting types, you can attract more players and keep them engaged, enhancing their satisfaction and loyalty.",
    },
    {
      icon: FaMobileAlt,
      title: "Mobile Compatibility",
      text: "Manage your sportsbook seamlessly with our mobile-compatible platform, designed for on-the-go convenience. Enjoy full functionality and control from any device, whether it's a smartphone or tablet. Our responsive design ensures a user-friendly experience across different screen sizes, allowing you to stay connected and manage operations efficiently. Whether you're checking odds, managing bets, or analyzing reports, our mobile interface offers intuitive navigation and real-time access to key features, ensuring you can stay productive and responsive to your business needs wherever you are.",
    },
  ];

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
  ];

  const riskItems = [
    {
      icon: FaShieldAlt,
      title: "Automated Risk Controls",
      text: "Implement efficient automated risk management protocols to shield your sportsbook from potential losses. Our system allows you to set precise limits, continuously monitor exposure, and adjust betting lines based on real-time data. These automated controls help you manage risk proactively, ensuring your operations remain balanced and profitable even during high-stakes periods.",
    },
    {
      icon: FaUserShield,
      title: "Fraud Detection",
      text: "Protect your sportsbook with our convenient detection tools. These advanced systems are designed to identify and prevent suspicious activities before they impact your business. Our reliable security measures continuously analyze betting patterns and transactions, enabling you to detect and address any anomalies quickly. By avoiding fraudulent behavior, you can maintain the integrity and trustworthiness of your sportsbook.",
    },
    {
      icon: FaUsersCog,
      title: "Player Management",
      text: "Streamline the management of your player base with our comprehensive player management system. This powerful tool lets you track player performance, set customized betting limits, and offer tailored promotions to enhance player engagement and loyalty. By efficiently managing your players, you can provide a personalized experience that keeps them returning while maintaining control over your sportsbook’s risk exposure.",
    },
  ];

  return (
    <>
      <FeatureHero
        title="Sportsbook Solutions"
        image={featurepphaHero}
        imageAlt="Pay Per Head sportsbook, horse racing, and casino services"
      />

      <div className="mt-5">
        <SectionHeading
          eyebrow="Run Your"
          title="Sportsbook Like a Pro"
          text="with PayPerHeadAgents.com"
        />
      </div>

      <section className="sportsbook-tools py-5">
        <div>
          <Container className="my-5 py-5">
            <h3 className="sportsbook-features__subtitle mb-4 my-lg-5 text-center">
              Engaging Sportsbook Features
            </h3>

            <Row className="g-4 mt-3">
              {sportsbookFeatures.map((feature, index) => {
                const isOpen = openCard === index;
                const contentId = `sportsbook-feature-${index}`;

                return (
                  <Col xs={12} md={6} xl={4} key={feature.title}>
                    <Card className="sportsbook-card h-100">
                      <div
                        className={`sportsbook-card__visual sportsbook-card__visual--${
                          index % 2 === 0 ? "stadium" : "network"
                        }`}
                      >
                        <h3 className="sportsbook-card__visual-title">
                          {feature.title}
                        </h3>
                        <div className="sportsbook-card__artwork">
                          <FeatureArtwork feature={feature} />
                        </div>
                      </div>

                      <Card.Body className="d-flex flex-column p-2">
                        <Card.Text className="sportsbook-card__preview mb-3">
                          {feature.preview}{" "}
                          {!isOpen && (
                            <Button
                              variant="link"
                              className="sportsbook-card__toggle sportsbook-card__toggle--inline p-0"
                              aria-controls={contentId}
                              aria-expanded={false}
                              onClick={() => setOpenCard(index)}
                            >
                              Read more
                            </Button>
                          )}
                        </Card.Text>

                        <Collapse in={isOpen}>
                          <div id={contentId}>
                            <Card.Text className="sportsbook-card__details mb-3">
                              {feature.description}
                            </Card.Text>
                            <Button
                              variant="link"
                              className="sportsbook-card__toggle p-0"
                              aria-controls={contentId}
                              aria-expanded={true}
                              onClick={() => setOpenCard(null)}
                            >
                              Show less
                            </Button>
                          </div>
                        </Collapse>
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </Container>
        </div>

        <div
          className="tools-panel-wrap"
          style={{ "--tools-panel-bg": `url(${businessPeopleImg})` }}
        >
          <Container className="tools-panel">
            <h3 className="sportsbook-features__subtitle mb-4 my-lg-5 text-center">
              Comprehensive Management Tools
            </h3>

            <Col xs={12}>
              <Row className="g-4">
                {managementTools.map((item) => (
                  <Col md={6} key={item.title}>
                    <div className="tool-card h-100">
                      <div className="tool-card__icon">
                        <item.icon aria-hidden="true" />
                      </div>
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Container>
        </div>

        <div
          className="support-strip"
          style={{ "--support-strip-bg": `url(${callImg})` }}
        >
          <Container>
            <section className="mt-5">
              <h3 className="sportsbook-features__subtitle mb-4 my-lg-5 text-center">
                Reliable Customer Support
              </h3>

              <Row className="g-4 mt-4">
                {supportItems.map((item) => (
                  <Col md={6} key={item.title}>
                    <div className="support-card h-100">
                      <div className="support-card__icon">{item.icon}</div>
                      <div>
                        <h4 className="border-bottom border-2 border-danger pb-2">
                          {item.title}
                        </h4>
                        <p>{item.text}</p>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </section>
          </Container>
        </div>

        <div className="risk-section-wrap py-5">
          <Container>
            <section className="risk-section my-5">
              <h3 className="sportsbook-features__subtitle my-3 my-lg-5 text-center">
                Advanced Risk Management
              </h3>

              <div className="risk-timeline">
                {riskItems.map((item, i) => {
                  const stepOnRight = i !== 1;

                  return (
                    <Row
                      className="risk-row align-items-center g-4"
                      key={item.title}
                    >
                      <Col
                        xs={12}
                        lg={5}
                        className={
                          stepOnRight ? "order-1" : "order-1 order-lg-2"
                        }
                      >
                        <div className="risk-visual" aria-hidden="true">
                          <item.icon />
                        </div>
                      </Col>

                      <Col
                        xs={12}
                        lg={7}
                        className={
                          stepOnRight ? "order-2" : "order-2 order-lg-1"
                        }
                      >
                        <div className="risk-step">
                          <span>{i + 1}</span>
                          <div>
                            <h4>{item.title}</h4>
                            <p>{item.text}</p>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  );
                })}
              </div>
            </section>
          </Container>
        </div>
      </section>

      {/* <section className="sportsbook-features py-5">
        <Container>
          <SectionHeading
            eyebrow="Run Your"
            title="Sportsbook Like a Pro"
            text="with PayPerHeadAgents.com"
          />

          <section>
            <h3 className="sportsbook-features__subtitle mb-4 my-lg-5 text-center">
              Engaging Sportsbook Features
            </h3>

            <Row className="g-4">
              {sportsbookFeatures.map((feature, index) => {
                const isOpen = openCard === index;
                const contentId = `sportsbook-feature-${index}`;

                return (
                  <Col xs={12} md={6} xl={4} key={feature.title}>
                    <Card className="sportsbook-card h-100">
                      <div
                        className={`sportsbook-card__visual sportsbook-card__visual--${
                          index % 2 === 0 ? "stadium" : "network"
                        }`}
                      >
                        <FeatureArtwork feature={feature} />
                      </div>

                      <Card.Body className="d-flex flex-column p-4">
                        <Card.Title as="h3" className="mb-2">
                          {feature.title}
                        </Card.Title>
                        <Card.Text className="sportsbook-card__preview mb-3">
                          {feature.preview}{" "}
                          {!isOpen && (
                            <Button
                              variant="link"
                              className="sportsbook-card__toggle sportsbook-card__toggle--inline p-0"
                              aria-controls={contentId}
                              aria-expanded={false}
                              onClick={() => setOpenCard(index)}
                            >
                              Read more
                            </Button>
                          )}
                        </Card.Text>

                        <Collapse in={isOpen}>
                          <div id={contentId}>
                            <Card.Text className="sportsbook-card__details mb-3">
                              {feature.description}
                            </Card.Text>
                            <Button
                              variant="link"
                              className="sportsbook-card__toggle p-0"
                              aria-controls={contentId}
                              aria-expanded={true}
                              onClick={() => setOpenCard(null)}
                            >
                              Show less
                            </Button>
                          </div>
                        </Collapse>
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </section>

          <section>
            <h3 className="sportsbook-features__subtitle my-5 mb-lg-5 text-center">
              Comprehensive Management Tools
            </h3>

            <p>
              Our comprehensive management tools are designed to help you run a
              successful and efficient sportsbook. They provide everything you
              need to manage your operations effectively and offer your players
              an exceptional betting experience.
            </p>

            <div>
              <h4>User-Friendly Dashboard</h4>
              <p>
                Our user-oriented dashboard is the command center for your
                sportsbook. With its clean and easy-to-navigate interface, you
                can quickly access an all-encompassing view of your operations.
                This includes managing player accounts, tracking betting
                activity, and generating detailed reports. Whether you need to
                update account details, monitor active bets, or review financial
                transactions, our dashboard puts all the information you need at
                your fingertips.
              </p>
            </div>

            <div>
              <h4>Real-Time Data</h4>
              <p>
                Stay ahead of the game with access to up-to-the-minute data on
                betting lines, player activity, and financial transactions. Our
                real-time analytics ensure you are always informed about the
                latest developments in your sportsbook. This allows you to make
                timely decisions, adjust betting lines, and respond to player
                behavior as it happens. With our real-time data, you can
                optimize your operations, manage risks more effectively, and
                enhance the player experience.
              </p>
            </div>

            <div>
              <h4>Customizable Betting Options</h4>
              <p>
                Give your players the best betting experience with our wide
                range of customizable betting options. Whether they prefer live
                betting, props, parlays, or other types of wagers, our platform
                supports it all. You can tailor the betting options to meet your
                players' preferences, ensuring they have the choices they want.
                By offering a diverse array of betting types, you can attract
                more players and keep them engaged, enhancing their satisfaction
                and loyalty.
              </p>
            </div>

            <div>
              <h4>Mobile Compatibility</h4>
              <p>
                Manage your sportsbook seamlessly with our mobile-compatible
                platform, designed for on-the-go convenience. Enjoy full
                functionality and control from any device, whether it's a
                smartphone or tablet. Our responsive design ensures a
                user-friendly experience across different screen sizes, allowing
                you to stay connected and manage operations efficiently. Whether
                you're checking odds, managing bets, or analyzing reports, our
                mobile interface offers intuitive navigation and real-time
                access to key features, ensuring you can stay productive and
                responsive to your business needs wherever you are.
              </p>
            </div>
          </section>

          <section className="mt-5 mb-lg-5">
            <h3 className="sportsbook-features__subtitle my-4 my-lg-5 text-center">
              Reliable Customer Support
            </h3>

            <Row className="justify-content-around my-5 g-4 m-3 m-lg-0">
              <Col xs={12} md={5} className="border border-danger rounded p-5">
                <h4 className="fw-bold pb-3 border-bottom"><IoMdContact className="text-danger" /> Dedicated Support Team</h4>
                <p className="text-secondary mt-4">
                  Our dedicated support team is committed to providing
                  comprehensive assistance whenever needed. Whether you require
                  technical support, operational guidance, or have general
                  inquiries, our experienced team is available during our
                  business hours to ensure your needs are met promptly and
                  professionally.{" "}
                </p>
              </Col>
              <Col xs={12} md={5} className="border border-danger rounded p-5">
                <h4 className="fw-bold pb-3 border-bottom"><IoMdChatbubbles className="text-danger" /> Live Chat Support</h4>
                <p className="text-secondary mt-4">
                  Access immediate assistance through our live chat service. Our
                  experienced support agents are on standby to offer quick and
                  practical solutions to your queries. Whether you have
                  questions about our platform's features, need help navigating
                  your account, or require troubleshooting, our live chat
                  support ensures you receive timely assistance to keep your
                  operations running smoothly.
                </p>
              </Col>
            </Row>
          </section>

          <section>
            <h3 className="sportsbook-features__subtitle mb-4 my-lg-5 text-center">
              Advanced Risk Management
            </h3>
            <p>
              Our risk management tools are designed to give you the peace of
              mind of knowing your operation is secure and well-managed. They
              allow you to focus on growing your business and delivering an
              exceptional betting experience to your players.
            </p>

            <h4>Automated Risk Controls</h4>
            <p>
              Implement efficient automated risk management protocols to shield
              your sportsbook from potential losses. Our system allows you to
              set precise limits, continuously monitor exposure, and adjust
              betting lines based on real-time data. These automated controls
              help you manage risk proactively, ensuring your operations remain
              balanced and profitable even during high-stakes periods.
            </p>

            <h4>Fraud Detection</h4>
            <p>
              Protect your sportsbook with our convenient detection tools. These
              advanced systems are designed to identify and prevent suspicious
              activities before they impact your business. Our reliable security
              measures continuously analyze betting patterns and transactions,
              enabling you to detect and address any anomalies quickly. By
              avoiding fraudulent behavior, you can maintain the integrity and
              trustworthiness of your sportsbook.
            </p>

            <h4>Player Management</h4>
            <p>
              Streamline the management of your player base with our
              comprehensive player management system. This powerful tool lets
              you track player performance, set customized betting limits, and
              offer tailored promotions to enhance player engagement and
              loyalty. By efficiently managing your players, you can provide a
              personalized experience that keeps them returning while
              maintaining control over your sportsbook’s risk exposure.
            </p>
          </section>
        </Container>
      </section> */}

      <CTASports />

      <ContactInfo />
    </>
  );
}
