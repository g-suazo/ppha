import { lazy } from "react";
import { Container } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import ScrollToTopButton from "./components/common/ScrollToTopButton.jsx";

const Header = lazy(() => import("./components/layout/Header.jsx"));
const Footer = lazy(() => import("./components/layout/Footer.jsx"));

function App() {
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
