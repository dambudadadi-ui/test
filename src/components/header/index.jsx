import "./header.css";
import { OtherTitle } from "../array";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <div className="header">
      <img className="logo" src="/images/logo.webp" alt="logo" />
      <div className="nav-container">
        {OtherTitle.map(({ title, link }, index) => (
          <NavLink  key={index} to={link} activeClassName="active-link">
            {title}
          </NavLink>
        ))}
    <p>How It Works</p>
    <p>Contact</p>
      </div>

      <div className="right-section">
        <p className="dolar">$</p>
        <div className="global">
          <img className="global-img" src="/images/global.png" alt="global" />
        </div>
        <div className="login">
          <img className="login-img" src="/images/login.png" alt="login" />
        </div>
        <p className="login-title">Login</p>
      </div>
    </div>
  );
}

export default Header;
