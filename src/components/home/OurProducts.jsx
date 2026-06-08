import { Col, Container, Row } from "react-bootstrap";
import casinoImage from "../../assets/products/casino.jpg";
import horseRacingImage from "../../assets/products/horse-racing.jpg";
import liveBettingImage from "../../assets/products/live-betting.jpg";
import mobileBettingImage from "../../assets/products/mobile-betting.jpg";
import sportsBettingImage from "../../assets/products/sportsbook.png";
import tailoredSolutionsImage from "../../assets/products/tailored-solutions.jpg";
import SectionHeading from "../common/SectionHeading.jsx";

const products = [
  {
    title: "Sports Betting",
    text: "Cater to a wide range of sports enthusiasts by offering odds on over 500 sports leagues, including the major leagues worldwide and popular international events.",
    image: sportsBettingImage,
  },
  {
    title: "Live Betting",
    text: "Enhance player engagement and boost betting activity with real-time in-game wagering opportunities. Live betting allows players to react to the action as it unfolds, leading to a more dynamic and exciting experience.",
    image: liveBettingImage,
  },
  {
    title: "Casino",
    text: "Offer a complete casino experience with a variety of player-favorite games, including slots, table games, and live dealer options. This diverse selection caters to different preferences and keeps players entertained.",
    image: casinoImage,
  },
  {
    title: "Horse Racing",
    text: "Expand your offerings and attract new customers with exciting horse racing betting options. Our platform allows players to wager on races from tracks worldwide, adding another captivating dimension to your sportsbook.",
    image: horseRacingImage,
  },
  {
    title: "Mobile Betting",
    text: "Capture the on-the-go betting market by ensuring your platform is optimized for mobile devices, allowing players to place bets conveniently anytime, anywhere.",
    image: mobileBettingImage,
  },
  {
    title: "Tailored Solutions",
    text: "Craft a unique and engaging sportsbook experience for your players with our customizable solutions. Our flexible platform empowers you to personalize your offerings to meet your specific business needs and preferences.",
    image: tailoredSolutionsImage,
  },
];

export default function OurProducts() {
  return (
    <section className="our-products-section">
      <Container>
        <SectionHeading
          eyebrow="Built to Maximize Results"
          title="Our Products"
          text="Explore a complete range of betting solutions designed to engage players and grow your business."
        />

        <Row className="g-3 g-lg-4 justify-content-center">
          {products.map((product) => (
            <Col xs={12} md={6} xl={4} key={product.title}>
              <article className="product-card h-100">
                <div className="product-card__media">
                  <img src={product.image} alt="" />
                </div>
                <div className="product-card__content">
                  <h3>{product.title}</h3>
                  <p>{product.text}</p>
                </div>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
