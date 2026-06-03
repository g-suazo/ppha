import headerBg from "../../assets/bg_demo_page.jpg"

export default function InternalHeader({ title }) {
  return (
    <div className="internal-header-wrapper">
      <div
        className="internal-header"
        style={{ "--internal-header-bg": `url(${headerBg})` }}
      >
        <h1>{title}</h1>
      </div>
    </div>
  )
}
