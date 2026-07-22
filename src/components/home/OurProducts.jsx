import { Col, Container, Row } from "react-bootstrap";
import casinoImage from "../../assets/products/casino.jpg";
import horseRacingImage from "../../assets/products/horse-racing.jpg";
import liveBettingImage from "../../assets/products/live-betting.jpg";
import mobileBettingImage from "../../assets/products/mobile-betting.jpg";
import sportsBettingImage from "../../assets/products/sportsbook.png";
import tailoredSolutionsImage from "../../assets/products/tailored-solutions.jpg";
import SectionHeading from "../common/SectionHeading.jsx";

function getImageSrc(image, fallbackImage) {
  return image?.url || image?.src || image?.content || fallbackImage;
}

export default function OurProducts({ cms }) {
  const h2 = cms?.getBlocks?.("h2") || [];
  const h5 = cms?.getBlocks?.("h5") || [];
  const h6 = cms?.getBlocks?.("h6") || [];
  const p = cms?.getBlocks?.("p") || [];
  const imgs = cms?.getBlocks?.("img") || [];

  const defaultProducts = [
  {
    title:  h5[11]?.content || "Sports Betting",
    text: "Cater to a wide range of sports enthusiasts by offering odds on over 500 sports leagues, including the major leagues worldwide and popular international events.",
    image: getImageSrc(imgs[5], sportsBettingImage),
  },
  {
    title: h5[12]?.content || "Live Betting",
    text: p[12]?.content || "Enhance player engagement and boost betting activity with real-time in-game wagering opportunities. Live betting allows players to react to the action as it unfolds, leading to a more dynamic and exciting experience.",
    image: getImageSrc(imgs[6], liveBettingImage),
  },
  {
    title: h5[13]?.content || "Casino",
    text: p[13]?.content || "Offer a complete casino experience with a variety of player-favorite games, including slots, table games, and live dealer options. This diverse selection caters to different preferences and keeps players entertained.",
    image: getImageSrc(imgs[7], casinoImage),
  },
  {
    title: h5[14]?.content || "Horse Racing",
    text: p[14]?.content || "Expand your offerings and attract new customers with exciting horse racing betting options. Our platform allows players to wager on races from tracks worldwide, adding another captivating dimension to your sportsbook.",
    image: getImageSrc(imgs[8], horseRacingImage),
  },
  {
    title: h5[15]?.content || "Mobile Betting",
    text: p[15]?.content || "Capture the on-the-go betting market by ensuring your platform is optimized for mobile dvevices, allowing players to place bets conveniently anytime, anywhere.",
    image: getImageSrc(imgs[9], mobileBettingImage),
  },
  {
    title: h5[16]?.content || "Tailored Solutions",
    text: p[16]?.content || "Craft a unique and engaging sportsbook experience for your players with our customizable solutions. Our flexible platform empowers you to personalize your offerings to meet your specific business needs and preferences.",
    image: getImageSrc(imgs[10], tailoredSolutionsImage),
  },
];

  const products = defaultProducts.map((product, index) => ({
    ...product,
    title: h5[index + 11]?.content || product.title,
    text: p[index + 11]?.content || product.text,
    image: getImageSrc(imgs[index + 5], product.image),
    imageAlt: imgs[index + 5]?.alt || product.title,
  }));

  return (
    <section className="our-products-section reveal-section reveal-animate">
      <Container>
        <SectionHeading
          eyebrow=""
          title={h2[2]?.content || "Our Products"}
          text={h6[2]?.content || "Maximize Results: Explore Our Feature Set"}
          renderHtml={cms?.renderHtml}
        />

        <Row className="g-3 g-lg-4 justify-content-center reveal-animate">
          {products.map((product) => (
            <Col xs={12} md={6} xl={4} key={product.title}>
              <article className="product-card h-100">
                <div className="product-card__media">
                  <img src={product.image} alt={product.imageAlt} />
                </div>
                <div className="product-card__content">
                  <h3
                    dangerouslySetInnerHTML={cms.renderHtml(product.title)}
                  />
                  <p
                    dangerouslySetInnerHTML={cms.renderHtml(product.text)}
                  />
                </div>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
