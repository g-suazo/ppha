import { lazy } from "react";
import { Container } from "react-bootstrap";
import { Outlet, useLocation } from "react-router-dom";
import ScrollToTopButton from "./components/common/ScrollToTopButton.jsx";
import useRouteReveal from "./hooks/useRouteReveal.js";
import useSmoothScroll from "./hooks/useSmoothScroll.js";

const Header = lazy(() => import("./components/layout/Header.jsx"));
const Footer = lazy(() => import("./components/layout/Footer.jsx"));

function App() {
  const { pathname } = useLocation();

  useSmoothScroll(pathname);
  useRouteReveal(pathname);

  return (
    <Container fluid className="app-shell p-0">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollToTopButton />
    </Container>
  );
}

export default App;
