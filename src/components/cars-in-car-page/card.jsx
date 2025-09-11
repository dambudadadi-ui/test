import "./card-car-page.css";

export default function Card({ img }) {
  return (
    <div className="cards">
      <img src={img} i alt="Cars" />
      <div className="card-contents">
        <div className="car-names">
          <h3>Elantra 2016</h3>
          <div className="small-titles">Hyundai</div>
        </div>
        <div className="car-infos">
          <span>
            <i className="fa-solid fa-tachometer-alt"></i>95,000 km
          </span>
          <span>
            <i className="fa-solid fa-gas-pump"></i>Petrol
          </span>
          <span>
            <i className="fa-solid fa-cogs"></i>Auto
          </span>
        </div>
        <p className="starting-prices">Starting price</p>
        <div className="price-and-btns">
          <div className="car-prices">$5,200</div>
          <p href="#" className="details-btns">
            Details
          </p>
        </div>
      </div>
    </div>
  );
}
