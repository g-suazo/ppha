import PageHelmet from "../components/common/PageHelmet.jsx";
import useCmsPage from "../hooks/useCmsPage.js";
import SignupWizard from "./SignupWizard.jsx";

export default function GetStarted() {
  const { helmet } = useCmsPage("Login", {
    defaultHelmet: {
      title: "Get Started | PPHA",
      description: "Start with PayPerHead Agents.",
    },
  });

  return (
    <>
      <PageHelmet helmet={helmet} />
      <SignupWizard />
    </>
  );
}
