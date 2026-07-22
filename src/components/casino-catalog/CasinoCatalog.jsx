import { useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import { FaCompress, FaDice, FaExpand, FaLock } from "react-icons/fa";

const CasinoCatalog = () => {
  const [visible, setVisible] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const frameRef = useRef(null);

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

  useEffect(() => {
    const handleFullscreenChange = () => {
      setFullscreen(document.fullscreenElement === frameRef.current);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    if (!frameRef.current) {
      return;
    }

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    await frameRef.current.requestFullscreen();
  };

  return (
    <Container fluid className="p-0 reveal-section reveal-animate">
      <div
        ref={frameRef}
        className={`casino-catalog-wrap ${
          visible ? "casino-catalog-wrap--visible" : ""
        } ${fullscreen ? "casino-catalog-wrap--fullscreen" : ""}`}
      >
        <div className="casino-catalog-toolbar">
          <div className="casino-catalog-toolbar__tab" aria-hidden="true">
            <FaDice />
            <span>Casino Catalog</span>
          </div>
          <div className="casino-catalog-toolbar__address" aria-hidden="true">
            <FaLock />
            <span>secure casino preview</span>
          </div>
          <div className="casino-catalog-toolbar__actions d-none d-lg-block">
            <button
              className="casino-catalog-toolbar__button"
              type="button"
              onClick={toggleFullscreen}
              aria-label={fullscreen ? "Exit fullscreen" : "Open fullscreen"}
            >
              {fullscreen ? <FaCompress /> : <FaExpand />}
              {fullscreen ? "Exit" : "360 View"}
            </button>
          </div>
        </div>
        <iframe
          allow="fullscreen"
          allowFullScreen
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
