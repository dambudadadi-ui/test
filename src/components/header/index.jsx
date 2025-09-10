import "./header.css";
import { OtherTitle } from "../array";
import { NavLink, Link } from "react-router";

// function NavLink({ text, isActive }) {
//   return (
//     <p className={`nav-link ${isActive ? "active" : ""}`} href="#">
//       {text}
//     </p>
//   );
// }

function Header() {
  return (
    <div className="header">
      <img className="logo" src="../images/logo.webp" alt="" />
      {/* <NavLink text="Home" isActive={true} /> */}
      {OtherTitle.map(({ title, link }, index) => (
        <NavLink key={index} to={link}>
          {title}
        </NavLink>
      ))}
      <div className="right-section">
        <p className="dolar">$</p>
        <div className="global">
          <img className="global-img" src="../images/global.png" alt="global" />
        </div>
        <div className="login">
          <img className="login-img" src="../images/login.png" alt="login" />
        </div>
        <p className="login-title">Login</p>
      </div>
    </div>
  );
}
export default Header;
// function NavLink({ text, isActive }) {
//   return <p className={`nav-link ${isActive ? "active" : ""}`}>{text}</p>;
// }

// function Header() {
//   return (
//     <div className="header">
//       <img className="logo" src="../images/logo.webp" alt="Logo" />
//       <NavLink text="Home" isActive={true} />
//       {OtherTitle.map((title, index) => (
//         <NavLink key={index} text={title} />
//       ))}
//       <div className="right-section">
//         <p className="dolar">$</p>
//         <p className="global">
//           <img className="global-img" src="../images/global.png" alt="global" />
//         </p>
//         <p className="login">
//           <img className="login-img" src="../images/login.png" alt="login" />
//         </p>
//         <p className="login-title">Login</p>
//       </div>
//     </div>
//   );
// }
