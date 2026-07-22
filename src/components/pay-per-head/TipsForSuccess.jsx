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

import SectionHeading from "../common/SectionHeading.jsx";

const groups = [
  {
    imageIndex: 7,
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
    points: [0, 3],
  },
  {
    imageIndex: 6,
    title: (
      <>
        Smarter <span>Sportsbook</span> Operations
      </>
    ),
    intro:
      "Use player insights and market awareness to make confident operational decisions.",
    buttonText: "Get Started",
    buttonTo: "/get-started",
    badges: [
      { icon: <MdTimeline />, label: "Player Activity" },
      { icon: <MdUpdate />, label: "Stay Informed" },
      { icon: <MdDashboardCustomize />, label: "Custom Betting" },
    ],
    points: [2, 4, 1],
  },
];

export default function TipsForSuccess({ cms }) {
  const h2 = cms?.getBlocks?.("h2") || [];
  const h5 = cms?.getBlocks?.("h5") || [];
  const p = cms?.getBlocks?.("p") || [];
  const imgs = cms?.getBlocks?.("img") || [];

  const tips = Array.from({ length: 5 }, (_, index) => ({
    title: h5[index + 12]?.content || "",
    description: p[index + 13]?.content || "",
  }));

  const [openPoint, setOpenPoint] = useState(null);

  return (
    <section className="tips-success-section py-5 reveal-section reveal-animate">
      <Container className="py-lg-5">
        <SectionHeading
          eyebrow="Practical Strategies"
          title={h2[3]?.content || ""}
          text="Explore proven ways to attract players, strengthen retention, and manage your sportsbook with confidence."
        />

        <Row className="g-4 justify-content-center">
          {groups.map((group) => (
            <Col xs={12} lg={5} key={group.intro}>
              <Card className="tips-feature-card border-0 h-100">
                <div className="tips-img-area">
                  {imgs[group.imageIndex]?.src && (
                    <img
                      src={imgs[group.imageIndex].src}
                      alt={imgs[group.imageIndex].alt || ""}
                      className="tips-person-img"
                    />
                  )}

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
                    {group.points.map((pointIndex) => {
                      const point = tips[pointIndex];
                      const pointId = `tip-${pointIndex}`;

                      return (
                        <li key={pointIndex}>
                          <button
                            aria-controls={pointId}
                            aria-expanded={openPoint === pointIndex}
                            className="bg-transparent border-0 p-0 text-reset text-start w-100 d-flex align-items-center justify-content-between gap-3"
                            onClick={() =>
                              setOpenPoint(
                                openPoint === pointIndex ? null : pointIndex,
                              )
                            }
                            type="button"
                          >
                            <span>{point.title}</span>
                            <span
                              aria-hidden="true"
                              className="d-inline-flex flex-shrink-0 text-danger"
                            >
                              {openPoint === pointIndex ? (
                                <MdRemove />
                              ) : (
                                <MdAdd />
                              )}
                            </span>
                          </button>
                          <Collapse in={openPoint === pointIndex}>
                            <div id={pointId}>
                              <p className="mb-0 mt-3 text-secondary">
                                {point.description}
                              </p>
                            </div>
                          </Collapse>
                        </li>
                      );
                    })}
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
