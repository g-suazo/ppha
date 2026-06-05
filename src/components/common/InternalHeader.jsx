import headerBg from "../../assets/bg_demo_page.jpg"

export default function InternalHeader({ eyebrow, title, text }) {
  return (
    <div className="internal-header-wrapper">
      <div
        className="internal-header"
        style={{ "--internal-header-bg": `url(${headerBg})` }}
      >
        <div className="internal-header__content">
          {eyebrow ? <span className="internal-header__eyebrow">{eyebrow}</span> : null}
          <h1>{title}</h1>
          {text ? <p>{text}</p> : null}
        </div>
      </div>
    </div>
  )
}
