import { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button, Collapse } from "react-bootstrap";
import {
  MdPersonAddAlt1,
  MdDashboardCustomize,
  MdTimeline,
  MdPaid,
  MdUpdate,
  MdAdd,
  MdRemove,
} from "react-icons/md";

import mobileImg from "../../assets/perhead/mobile.png";
import businessImg from "../../assets/perhead/business.png";
import SectionHeading from "../common/SectionHeading.jsx";

const pointDescriptions = {
  "Focus on Player Acquisition":
    "Attracting new players is crucial for the growth of your sportsbook. Utilize marketing strategies such as social media promotions, referral programs, and targeted advertising to expand your player base.",
  "Customize Betting Options":
    "Tailor your betting lines and options to cater to your players' preferences. Offering a variety of betting markets and competitive odds can enhance player satisfaction and retention.",
  "Monitor Player Activity":
    "Review player activity reports regularly to identify trends and adjust your strategies accordingly. Understanding your players' behavior can help you make data-driven decisions to optimize your operations.",
  "Offer Incentives":
    "Incentives such as bonuses, promotions, and loyalty programs can motivate players to stay active and engaged. Consider implementing these strategies to boost player retention and loyalty.",
  "Stay Informed":
    "Keep up with the latest trends and developments in the sports betting industry. Staying informed allows you to adapt to changes and stay ahead of the competition.",
};

const groups = [
  {
    image: businessImg,
    title: (
      <>
        Player <span>Growth</span> Strategies
      </>
    ),
    intro:
      "Attract new players and build lasting engagement with focused growth strategies.",
    buttonText: "Request a Demo",
    buttonTo: "/demo",
    badges: [
      { icon: <MdPersonAddAlt1 />, label: "Player Acquisition" },
      { icon: <MdPaid />, label: "Player Incentives" },
    ],
    points: ["Focus on Player Acquisition", "Offer Incentives"],
  },
  {
    image: mobileImg,
    title: (
      <>
        Smarter <span>Sportsbook</span> Operations
      </>
    ),
    intro:
      "Use player insights and market awareness to make confident operational decisions.",
    buttonText: "Get Started",
    buttonTo: "/sign",
    badges: [
      { icon: <MdTimeline />, label: "Player Activity" },
      { icon: <MdUpdate />, label: "Stay Informed" },
      { icon: <MdDashboardCustomize />, label: "Custom Betting" },
    ],
    points: [
      "Monitor Player Activity",
      "Stay Informed",
      "Customize Betting Options",
    ],
  },
];

export default function TipsForSuccess() {
  const [openPoint, setOpenPoint] = useState(null);

  return (
    <section className="tips-success-section py-5">
      <Container className="py-lg-5">
        <SectionHeading
          eyebrow="Practical Strategies"
          title="Tips for Success"
          text="Explore proven ways to attract players, strengthen retention, and manage your sportsbook with confidence."
        />

        <Row className="g-4 justify-content-center">
          {groups.map((group) => (
            <Col xs={12} lg={5} key={group.intro}>
              <Card className="tips-feature-card border-0 h-100">
                <div className="tips-img-area">
                  <img src={group.image} alt="" className="tips-person-img" />

                  {group.badges.map((badge, index) => (
                    <div
                      className={`tips-badge tips-badge-${index + 1}`}
                      key={badge.label}
                    >
                      <div className="tips-badge-icon">{badge.icon}</div>
                      <span>{badge.label}</span>
                    </div>
                  ))}
                </div>

                <Card.Body className="p-4 p-lg-5 d-flex flex-column">
                  <Card.Title as="h3" className="tips-card-title">
                    {group.title}
                  </Card.Title>

                  <Card.Text className="tips-intro">{group.intro}</Card.Text>

                  <ul className="tips-list list-unstyled mb-4 flex-grow-1">
                    {group.points.map((point) => (
                      <li key={point}>
                        <button
                          aria-controls={`tip-${point.replaceAll(" ", "-")}`}
                          aria-expanded={openPoint === point}
                          className="bg-transparent border-0 p-0 text-reset text-start w-100 d-flex align-items-center justify-content-between gap-3"
                          onClick={() =>
                            setOpenPoint(openPoint === point ? null : point)
                          }
                          type="button"
                        >
                          <span>{point}</span>
                          <span
                            aria-hidden="true"
                            className="d-inline-flex flex-shrink-0 text-danger"
                          >
                            {openPoint === point ? <MdRemove /> : <MdAdd />}
                          </span>
                        </button>
                        <Collapse in={openPoint === point}>
                          <div id={`tip-${point.replaceAll(" ", "-")}`}>
                            <p className="mb-0 mt-3 text-secondary">
                              {pointDescriptions[point]}
                            </p>
                          </div>
                        </Collapse>
                      </li>
                    ))}
                  </ul>

                  <Button
                    as={Link}
                    to={group.buttonTo}
                    className="btn btn-red px-4 fw-bold align-self-start"
                  >
                    {group.buttonText}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
