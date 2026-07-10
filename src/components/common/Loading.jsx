import { Spinner } from "react-bootstrap";
import logoIcon from "../../assets/icon_ppha.png";

export default function Loading() {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <img src={logoIcon} className='img-fluid' alt="Pay Per Head Agents Icon"></img>
    </div>
  );
}
