import { Container } from "react-bootstrap";
import FeatureHero from "../../components/common/FeatureHero.jsx";
import PageHelmet from "../../components/common/PageHelmet.jsx";

import SectionHeading from "../../components/common/SectionHeading.jsx";
import CTASports from "../../components/common/CTASports.jsx";
import ContactInfo from "../../components/common/ContactInfo.jsx";
import HowItWorksSteps from "../../components/pay-per-head/HowItWorksSteps.jsx";
import useCmsPage from "../../hooks/useCmsPage.js";

import featurepphaHero from "../../assets/features-hero/ppha-services.png";
import ServiceHighlights from "../../components/pay-per-head/ServiceHighlights.jsx";
import TipsForSuccess from "../../components/pay-per-head/TipsForSuccess.jsx";

function getImageSrc(image, fallbackImage) {
  return image?.url || image?.src || image?.content || fallbackImage;
}

export default function PayPerHead() {
  const cmsPage = useCmsPage("BasicPage", {
    title: "Services",
    defaultHelmet: {
      title: "Pay Per Head Services | Pay per Head Agents",
      description:
        "Explore Pay Per Head services, support, and platform tools.",
    },
  });

  const { helmet, getBlocks, renderHtml } = cmsPage;

  const h1 = getBlocks("h1");
  const h2 = getBlocks("h2");
  const p = getBlocks("p");
  const divs = getBlocks("div");
  const imgs = getBlocks("img");

  return (
    <>
      <PageHelmet helmet={helmet} />

      <FeatureHero
        title={h1[0]?.content || "Pay Per Head Services"}
        buttonText={divs[0]?.content || "Get Started Now!"}
        image={getImageSrc(imgs[0], featurepphaHero)}
        imageAlt={
          imgs[0]?.alt ||
          "Pay Per Head sportsbook, horse racing, and casino services"
        }
      />

      <Container className="py-5 reveal-section reveal-animate">
        <SectionHeading
          eyebrow={divs[1]?.content || "What is"}
          title={h2[0]?.content || "Pay Per Head?"}
          text={
            divs[2]?.content ||
            "Per Head (PPH) is a service that provides bookmakers with the tools and software needed to manage their sportsbook operations efficiently."
          }
        />
        <div className="demo-intro accent-copy mx-auto my-5 mb-lg-5 order-1 order-lg-0">
          <p
            dangerouslySetInnerHTML={renderHtml(
              p[0]?.content ||
                "With PPH, bookmakers pay a fixed fee per active player each week, granting them access to a comprehensive suite of services and features to streamline their business. This model allows bookies to focus on growing their clientele and maximizing profits without the hassle of managing the technical and administrative aspects of their operations.",
            )}
          />
        </div>
      </Container>

      <HowItWorksSteps cms={cmsPage} />

      <ServiceHighlights cms={cmsPage} />

      <TipsForSuccess cms={cmsPage}/>

      <CTASports />

      <ContactInfo text="If you have any questions or need further information, don't hesitate to contact us. Our team is here to help you make the most of our services." />
    </>
  );
}
