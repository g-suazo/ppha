import { Container } from "react-bootstrap";
import FeatureHero from "../components/common/FeatureHero.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";

import SectionHeading from "../components/common/SectionHeading.jsx";
import CTASports from "../components/common/CTASports.jsx";
import ContactInfo from "../components/common/ContactInfo.jsx";
import HowItWorksSteps from "../components/pay-per-head/HowItWorksSteps.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

import featurepphaHero from "../assets/features-hero/ppha-services.png";
import ServiceHighlights from "../components/pay-per-head/ServiceHighlights";
import TipsForSuccess from "../components/pay-per-head/TipsForSuccess";

export default function PayPerHead() {
  const { helmet } = useCmsPage("BasicPage", {
    title: "Pay Per Head Services",
    defaultHelmet: {
      title: "Pay Per Head Services | PPHA",
      description:
        "Explore Pay Per Head services, support, and platform tools.",
    },
  });

  return (
    <>
      <PageHelmet helmet={helmet} />

      <FeatureHero
        title="Pay Per Head Services"
        image={featurepphaHero}
        imageAlt="Pay Per Head sportsbook, horse racing, and casino services"
      />

      <Container className="py-5">
        <SectionHeading
          eyebrow="What is"
          title="Pay Per Head?"
          text="Per Head (PPH) is a service that provides
            bookmakers with the tools and software needed to manage their
            sportsbook operations efficiently."
        />
        <div className="demo-intro accent-copy mx-auto my-5 mb-lg-5 order-1 order-lg-0">
          <p>
            With PPH, bookmakers pay a fixed fee per active player each week,
            granting them access to a comprehensive suite of services and
            features to streamline their business. This model allows bookies to
            focus on growing their clientele and maximizing profits without the
            hassle of managing the technical and administrative aspects of their
            operations.
          </p>
        </div>
      </Container>

      <HowItWorksSteps />

      <ServiceHighlights />

      <TipsForSuccess />

      <CTASports />

      <ContactInfo />
    </>
  );
}
