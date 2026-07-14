import { Container } from "react-bootstrap";
import useTermsContent from "../../content/hooks/useTermsContent.js";
import InternalHeader from "./InternalHeader.jsx";
import PageHelmet from "./PageHelmet.jsx";

export default function PolicyPage({
  type,
  eyebrow = "Legal",
  fallbackTitle = type,
}) {
  const { blocks, entry, error, helmet, loading, renderHtml, translation } =
    useTermsContent(type, {
      defaultHelmet: {
        title: `${fallbackTitle} | PPHA`,
      },
    });
  const pageTitle = translation?.title || entry?.title || fallbackTitle;

  return (
    <>
      <PageHelmet helmet={helmet} />
      <InternalHeader eyebrow={eyebrow} title={pageTitle}/>
      <section className="policy-page content-section">
        <Container className="policy-page__container">
          <article className="policy-page__panel">
            <div className="policy-page__heading">
              <span>{type}</span>
              <h2>{pageTitle}</h2>
            </div>

            {loading && !blocks.length && (
              <div className="policy-page__status" role="status">
                Loading policy content...
              </div>
            )}

            {error && !blocks.length && (
              <div
                className="policy-page__status policy-page__status--error"
                role="alert"
              >
                The policy content is temporarily unavailable. Please try again later.
              </div>
            )}

            {!loading && !error && !blocks.length && (
              <div className="policy-page__status">
                No policy content is currently available.
              </div>
            )}

            {!!blocks.length && (
              <div className="policy-page__content">
                {blocks.map((block, index) => (
                  <div
                    className={`policy-page__block policy-page__block--${String(
                      block.type || "html",
                    ).toLowerCase()}`}
                    dangerouslySetInnerHTML={renderHtml(block.content)}
                    key={block.id || `${block.type || "block"}-${index}`}
                  />
                ))}
              </div>
            )}
          </article>
        </Container>
      </section>
    </>
  );
}
