import { renderHtml as renderCmsHtml } from "../../content/utils/content.js";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  renderHtml = renderCmsHtml,
}) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && (
        <span
          className="section-heading__eyebrow"
          {...(renderHtml
            ? { dangerouslySetInnerHTML: renderHtml(eyebrow) }
            : { children: eyebrow })}
        />
      )}
      <h2
        className="section-title"
        {...(renderHtml
          ? { dangerouslySetInnerHTML: renderHtml(title) }
          : { children: title })}
      />
      {text && (
        <p
          {...(renderHtml
            ? { dangerouslySetInnerHTML: renderHtml(text) }
            : { children: text })}
        />
      )}
    </div>
  );
}
