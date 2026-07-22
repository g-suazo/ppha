import PageHelmet from "../../components/common/PageHelmet.jsx";
import useCmsPage from "../../hooks/useCmsPage.js";
import SignupWizard from "./SignupWizard.jsx";

export default function GetStarted() {
  const cmsPage = useCmsPage("Register", {
    defaultHelmet: {
      title: "Get Started | Pay Per Head Agents",
      description: "Start with PayPerHead Agents.",
    },
  });
  const { helmet } = cmsPage;

  return (
    <>
      <PageHelmet helmet={helmet} />
      <SignupWizard cms={cmsPage} />
    </>
  );
}
