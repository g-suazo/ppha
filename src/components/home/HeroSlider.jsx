import { createElement } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import Carousel from "react-bootstrap/Carousel";
import { FaCheckCircle, FaCog } from "react-icons/fa";
import { Link } from "react-router-dom";

import slide1 from "../../assets/hero/PPHA_hero_prop-builder-image.png";
import slidebg1 from "../../assets/hero/PPHA_main-banner_prop-builder-BG.jpg";
import slide2 from "../../assets/hero/Payperheadagents_Casino-image.png";
import slidebg2 from "../../assets/hero/Payperheadagents_BG.jpg";
import slide3 from "../../assets/hero/PPHA_banner_sportsbook-image.png";
import slide4 from "../../assets/hero/PPHA_banner_mobile-solution.png";
import slidebg3 from "../../assets/hero/PPHA_main-banner_prop-builder-BG-left.jpg";

const fallbackSlides = [
  {
    id: "prop-builder",
    background: slidebg1,
    mobileBackground: slidebg1,
    foreground: slide1,
    mobileForeground: slide1,
    alt: "PayPerHead Agents platform overview",
    layout: "split",
    eyebrow: "Launch",
    title: "Custom Props",
    highlight: "With The New Builder",
    subtitle: "",
    description: "",
    features: [
      { icon: FaCheckCircle, label: "Quick Picks" },
      { icon: FaCog, label: "Build Mode" },
    ],
    cta: "Start Building Props",
    to: "/get-started",
  },
  {
    id: "casino-catalog",
    background: slidebg2,
    mobileBackground: slidebg2,
    foreground: slide2,
    mobileForeground: slide2,
    alt: "Sportsbook solutions for agents",
    layout: "split-left",
    eyebrow: "1000+ Casino Titles",
    title: "Available Now",
    subtitle: "Offer A Complete Casino Experience",
    description: "Give players access to a deep catalog of casino games built to keep engagement high.",
    cta: "Check Our Casino Catalog Now",
    to: "/get-started",
  },
  {
    id: "sportsbook",
    background: slidebg1,
    mobileBackground: slidebg1,
    foreground: slide3,
    mobileForeground: slide3,
    alt: "PayPerHead Agents platform overview",
    layout: "split",
    eyebrow: "Launch Your ",
    title: "Sportsbook Today",
    highlight: "",
    subtitle: "Get Started with Our Top-Tier Pay Per Head Services",
    description: "Grow your business effortlessly with expert support and avanced tools. Partner with us today and unlock the full potential of your operations",
    cta: "Get Started Now",
    to: "/get-started",
  },
  {
    id: "mobile-sportsbook",
    background: slidebg3,
    mobileBackground: slidebg2,
    foreground: slide4,
    mobileForeground: slidebg2,
    alt: "Sportsbook solutions for mobile",
    layout: "split-left",
    eyebrow: "Maximize Profits with a",
    title: "Mobile Bettings Solution",
    subtitle: "Empower Your Customers to Bet On-the-Go",
    description: "Our mobile-optimized platform allows your clients to place bets anytime, anywhere. Increase engagement and revenue with our secure, user-friendly mobile betting solutions",
    cta: "Sign Up Today!",
    to: "/get-started",
  },
];

function getImageUrl(image) {
  if (!image) return "";
  if (typeof image === "string") return image;
  if (Array.isArray(image)) return getImageUrl(image[0]);
  return image.url || image.src || image.content || "";
}

function normalizeLink(link) {
  if (!link) return "/get-started";
  if (/^https?:\/\//i.test(link)) return link;
  return link.startsWith("/") ? link : `/${link}`;
}

function normalizeSlides(items = []) {
  return items
    .filter((item) => item?.is_enabled && (!item?.status || item.status === "active"))
    .sort((a, b) => Number(a.position || 0) - Number(b.position || 0))
    .map((item, index) => {
      const fallback = fallbackSlides[index] || fallbackSlides[0];
      const translation =
        item.translations?.find((entry) => entry?.language === "en") ||
        item.translations?.[0] ||
        {};
      const lines = String(translation.description || translation.html || "")
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      const isPropBuilder = index === 0;

      return {
        ...fallback,
        id: String(item.id || fallback.id),
        background: getImageUrl(item.image_background) || fallback.background,
        mobileBackground:
          getImageUrl(item.image_background) || fallback.mobileBackground,
        foreground: getImageUrl(item.image) || fallback.foreground,
        mobileForeground: getImageUrl(item.image) || fallback.mobileForeground,
        alt: translation.alt_text || fallback.alt,
        eyebrow: lines[0] || fallback.eyebrow,
        title: lines[1] || fallback.title,
        highlight: isPropBuilder ? lines[2] || fallback.highlight : "",
        subtitle: isPropBuilder ? "" : translation.text1 || fallback.subtitle,
        description: isPropBuilder
          ? ""
          : translation.text2 || fallback.description,
        features: isPropBuilder
          ? (fallback.features || []).map((feature, featureIndex) => ({
              ...feature,
              label: translation[`text${featureIndex + 1}`] || feature.label,
            }))
          : undefined,
        cta: translation.text_link || fallback.cta,
        to: normalizeLink(item.link),
      };
    });
}

export default function HeroSlider({ slidesData = [], loading = false }) {
  const apiSlides = normalizeSlides(slidesData);
  const slides = loading && !apiSlides.length
    ? []
    : apiSlides.length
      ? apiSlides
      : fallbackSlides;

  const renderText = (slide, isSplitLeft) => (
    <Col
      md={7}
      lg={7}
      className={[
        "hero-slider__text-col d-flex flex-column justify-content-center",
        "align-items-center text-center",
        isSplitLeft ? "align-items-md-start text-md-start" : "align-items-md-end text-md-end",
        isSplitLeft ? "align-items-lg-start text-lg-start" : "align-items-lg-end text-lg-end",
      ].join(" ")}
    >
      <div
        className={[
          "hero-slider__headline",
          "hero-slider__headline--split",
        ].filter(Boolean).join(" ")}
      >
        <span>{slide.eyebrow}</span>
        <strong>{slide.title}</strong>
        {slide.highlight && <span>{slide.highlight}</span>}
        {(slide.subtitle || slide.description) && (
          <div
            className={[
              "hero-slider__details",
              isSplitLeft ? "hero-slider__details--left" : "hero-slider__details--right",
            ].join(" ")}
          >
            {slide.subtitle && <h2>{slide.subtitle}</h2>}
            {slide.description && <p>{slide.description}</p>}
          </div>
        )}
        {slide.features && (
          <div
            className={[
              "hero-slider__features",
              isSplitLeft ? "justify-content-md-start" : "justify-content-md-end",
              isSplitLeft ? "justify-content-lg-start" : "justify-content-lg-end",
            ].join(" ")}
          >
            {slide.features.map(({ icon: Icon, label }) => (
              <span
                className={isSplitLeft ? "align-items-lg-start text-lg-start" : ""}
                key={label}
              >
                {createElement(Icon, { "aria-hidden": true })}
                {label}
              </span>
            ))}
          </div>
        )}
      </div>

      <div
        className={[
          "hero-slider__copy d-flex flex-column align-items-center",
          "hero-slider__copy--split",
          "mt-2 mt-lg-0",
          isSplitLeft ? "align-items-md-start" : "align-items-md-end",
          isSplitLeft ? "align-items-lg-start" : "align-items-lg-end",
        ].filter(Boolean).join(" ")}
      >
        <Button as={Link} to={slide.to} className="btn-primary-action mt-2 mt-lg-5">
          {slide.cta}
        </Button>
      </div>
    </Col>
  );

  const renderMedia = (slide) => (
    <Col md={5} lg={5} className="hero-slider__media-col d-flex align-items-end justify-content-center">
      <picture className="hero-slider__media-picture">
        <source media="(max-width: 575.98px)" srcSet={slide.mobileForeground} />
        <img
          src={slide.foreground}
          className="hero-slider__media img-fluid"
          alt=""
          aria-hidden="true"
        />
      </picture>
    </Col>
  );

  return (
    <Carousel fade className="hero-slider">
      {slides.map((slide) => {
        const isSplitLeft = slide.layout === "split-left";

        return (
          <Carousel.Item
            key={slide.id}
            className={[
              "hero-slider__item--split",
              `hero-slider__item--${slide.id}`,
              isSplitLeft ? "hero-slider__item--split-left" : "",
            ].filter(Boolean).join(" ")}
          >
            <picture>
              <source media="(max-width: 575.98px)" srcSet={slide.mobileBackground} />
              <img src={slide.background} className="hero-slider__bg d-block w-100" alt={slide.alt} />
            </picture>
            <Container fluid className="hero-slider__content hero-slider__content--split">
              <Row className="align-items-center h-100 g-0 g-md-4 justify-content-between">
                {isSplitLeft ? (
                  <>
                    {renderText(slide, isSplitLeft)}
                    {renderMedia(slide)}
                  </>
                ) : (
                  <>
                    {renderMedia(slide)}
                    {renderText(slide, isSplitLeft)}
                  </>
                )}
              </Row>
            </Container>
          </Carousel.Item>
        );
      })}
    </Carousel>
  );
}
