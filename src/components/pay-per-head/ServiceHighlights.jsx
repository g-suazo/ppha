import { Container, Row, Col, Card } from "react-bootstrap";
import {
  FaFootballBall,
  FaPhoneAlt,
  FaCog,
  FaLock,
  FaHeadset,
  FaLayerGroup,
} from "react-icons/fa";
import { GiCardAceHearts, GiHorseHead } from "react-icons/gi";
import SectionHeading from "../common/SectionHeading.jsx";

const highlights = [
  {
    icon: <FaFootballBall />,
    title: "Comprehensive Sportsbook Platform",
    text: "Our platform offers a robust sportsbook with live betting, props, and sharp lines across all major league sports and international events. Players can enjoy a seamless betting experience on desktop and mobile devices.",
    featured: true,
  },
  {
    icon: <FaLayerGroup />,
    title: "Prop Builder",
    text: "Give players more control over every wager with an intuitive Prop Builder. They can combine eligible player and game props into personalized bets, creating more engaging experiences and increasing the value of each betting opportunity.",
  },
  {
    icon: <GiCardAceHearts />,
    title: "Virtual and Live Casino",
    text: "In addition to the sportsbook, our PPH service includes access to a virtual casino and live casino options. Players can engage in a variety of casino games, adding another layer of excitement to your offering. Our live casino option has a % fee. You may contact our support team for further details.",
  },
  {
    icon: <GiHorseHead />,
    title: "Racebook",
    text: "Offer your players the thrill of horse racing with our integrated racebook. Our platform covers major tracks and races worldwide, providing a comprehensive betting experience.",
  },
  {
    icon: <FaPhoneAlt />,
    title: "Multilingual Call Center",
    text: "Our multilingual call center supports English, Spanish, Chinese, and Vietnamese, ensuring your players receive assistance in their preferred language. Our experienced agents are ready to help with any queries or issues.",
  },
  {
    icon: <FaCog />,
    title: "Advanced Reporting Tools",
    text: "Stay on top of your business with our advanced reporting tools. Access real-time data on player activity, betting trends, and financial performance to make informed decisions.",
  },
  {
    icon: <FaLock />,
    title: "Secure and Reliable",
    text: "We prioritize the security and reliability of our platform. With advanced encryption and security protocols, you can trust that your data and transactions are safe.",
  },
  {
    icon: <FaHeadset />,
    title: "Dedicated Customer Support",
    text: "Our experienced customer support team is available to assist you and your players all the way. Whether you need technical support or have general inquiries, we’re here to help.",
  },
];

export default function ServiceHighlights() {
  return (
    <section className="service-highlights py-5">
      <Container fluid className="py-lg-5">
        <SectionHeading
          eyebrow="Highlights of"
          title="Our Pay Per Head Service"
          text="Everything your bookie operation needs to manage players, expand
            markets, and run with confidence."
        />

        <Row className="g-4 justify-content-center">
          {highlights.map((item) => (
            <Col xs={12} md={6} lg={3} key={item.title}>
              <Card
                className={`service-card h-100 border-0 ${
                  item.featured ? "service-card" : ""
                }`}
              >
                <Card.Body className="p-4 p-lg-3">
                  <div className="service-card__icon mb-2">{item.icon}</div>

                  <Card.Title as="h3" className="fw-bold mb-2">
                    {item.title}
                  </Card.Title>

                  <Card.Text>{item.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
