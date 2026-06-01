import { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App.jsx";
import ContentProvider from "./content/context/ContentProvider.jsx";
import "@fontsource/open-sans/latin-400.css";
import "@fontsource/open-sans/latin-600.css";
import "@fontsource/open-sans/latin-700.css";
import "@fontsource/open-sans/latin-800.css";
import "./scss/index.scss";

import Loading from "./components/common/Loading.jsx";
import ScrollToTop from "./components/common/ScrollToTop.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const Resources = lazy(() => import("./pages/Resources.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Faq = lazy(() => import("./pages/Faq.jsx"));
const PayPerHead = lazy(() => import("./pages/PayPerHead.jsx"));
const SportsbookSolutions = lazy(() => import("./pages/SportsbookSolutions.jsx"));
const CasinoSolutions = lazy(() => import("./pages/CasinoSolutions.jsx"));
const HorseRacing = lazy(() => import("./pages/HorseRacing.jsx"));
const Demo = lazy(() => import("./pages/Demo.jsx"));
const GetStarted = lazy(() => import("./pages/GetStarted.jsx"));
const Terms = lazy(() => import("./pages/Terms.jsx"));
const TermsUse = lazy(() => import("./pages/TermsUse.jsx"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy.jsx"));
const ResponsibleGambling = lazy(() => import("./pages/ResponsibleGambling.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

createRoot(document.getElementById("root")).render(
  <HelmetProvider>
    <ContentProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<App />}>
              <Route index element={<Home />} />
              <Route path="home" element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="about-us" element={<About />} />
              <Route path="services" element={<Services />} />
              <Route path="pay-head" element={<PayPerHead />} />
              <Route path="sportsbook-solutions" element={<SportsbookSolutions />} />
              <Route path="casino-solutions" element={<CasinoSolutions />} />
              <Route path="horse-racing" element={<HorseRacing />} />
              <Route path="resources" element={<Resources />} />
              <Route path="frequently-asked-questions" element={<Faq />} />
              <Route path="demo" element={<Demo />} />
              <Route path="contact" element={<Contact />} />
              <Route path="contact-us" element={<Contact />} />
              <Route path="sign" element={<GetStarted />} />
              <Route path="terms" element={<Terms />} />
              <Route path="terms-use" element={<TermsUse />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="responsible-gambling" element={<ResponsibleGambling />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ContentProvider>
  </HelmetProvider>,
);
