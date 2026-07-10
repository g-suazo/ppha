import HeroSlider from "../components/home/HeroSlider.jsx";
import OurSoftware from "../components/home/OurSoftware.jsx";
import MainAdvantages from "../components/home/MainAdvantages.jsx";
import OurProducts from "../components/home/OurProducts.jsx";
import Sites from "../components/home/Sites.jsx";
import CTACasino from "../components/common/CTACasino.jsx";
import ContactInfo from "../components/common/ContactInfo.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";

export default function Home() {
  const { helmet } = useCmsPage("home", {
    defaultHelmet: {
      title: "PPHA | Home",
      description: "A clean React starter for the PPHA website.",
    },
  });

  return (
    <div className="home-page">
      <PageHelmet helmet={helmet} />
      
      <HeroSlider />

      <div className="reveal-animate"><MainAdvantages /></div>

      <div className="reveal-animate"><OurSoftware /></div>

      <div className="reveal-animate"><OurProducts /></div>

      <div className="reveal-animate"><Sites /></div>

      <div className="reveal-animate"><CTACasino /></div>

      <div className="reveal-animate"><ContactInfo /></div>
    </div>
  );
}
