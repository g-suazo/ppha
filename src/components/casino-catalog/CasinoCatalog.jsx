import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";

const CasinoCatalog = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Container fluid className="p-0">
      <div
        className={`casino-catalog-wrap ${
          visible ? "casino-catalog-wrap--visible" : ""
        }`}
      >
        <iframe
          className="casino-catalog"
          src="https://inc.jokergator.com/test/0824d00b-5a27-4850-bca3-16a74623c83f/index?username=ctest05"
          title="Casino Catalog"
          loading="lazy"
        />
      </div>
    </Container>
  );
};

export default CasinoCatalog;