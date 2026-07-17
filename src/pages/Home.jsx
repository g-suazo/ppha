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
  const cmsPage = useCmsPage("home", {
    defaultHelmet: {
      title: "Home | Pay per Head Agents",
      description: "A clean React starter for the Pay per Head Agents website.",
    },
  });
  const { helmet, sliders, slidersLoading } = cmsPage;

  return (
    <div className="home-page">
      <PageHelmet helmet={helmet} />
      
      <HeroSlider slidesData={sliders} loading={slidersLoading} />

      <MainAdvantages cms={cmsPage} />

      <OurSoftware cms={cmsPage} />

      <OurProducts cms={cmsPage} />

      <Sites cms={cmsPage} />

      <CTACasino />

      <ContactInfo />
    </div>
  );
}
