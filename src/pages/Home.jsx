import HeroSlider from "../components/home/HeroSlider.jsx";
import OurSoftware from "../components/home/OurSoftware.jsx";
import MainAdvantages from "../components/home/MainAdvantages.jsx";
import OurProducts from "../components/home/OurProducts.jsx";
import CTACasino from "../components/common/CTACasino.jsx";
import ContactInfoSection from "../components/common/ContactInfoSection.jsx";
import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";
import useReveal from "../hooks/useReveal.js";

export default function Home() {
  const { helmet } = useCmsPage("home", {
    defaultHelmet: {
      title: "PPHA | Home",
      description: "A clean React starter for the PPHA website.",
    },
  });

  useReveal();

  return (
    <>
      <PageHelmet helmet={helmet} />
      
      <HeroSlider />

      <MainAdvantages />

      <OurSoftware />

      <OurProducts />

      <CTACasino />

      <ContactInfoSection />
    </>
  );
}
