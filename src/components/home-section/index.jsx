import "./home-section.css";
import { Models, Auction } from "../array";
function HomeSection() {
  return (
    <div className="hero">
      <h1 className="Home-title">Find Your Dream Car</h1>
      <p className="Home-title-assistan">
        From Korea to Anywhere in the World!
      </p>
      <div className="Auction">
        <button className="Auction-btn">{Auction[0]}</button>
        <p>{Auction[1]}</p>
        <p>{Auction[2]}</p>
      </div>
      <div className="search-container">
        {Models.map((m, i) => (
          <select key={i}>
            <option>{m}</option>
          </select>
        ))}
        <button className="search-btn">Search</button>
      </div>
    </div>
  );
}
export default HomeSection;