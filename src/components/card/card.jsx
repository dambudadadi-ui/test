import "./card-container.css";
export function Card({ img }) {
  return (
    <div className="card">
      <img src={img} i alt="Car" />
      <div className="card-content">
        <div className="car-name">
          <h3>Elantra 2016</h3>
          <div className="small-title">Hyundai</div>
        </div>
        <div className="car-info">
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
        <p className="starting-price">Starting price</p>
        <div className="price-and-btn">
          <div className="car-price">$5,200</div>
          <p href="#" className="details-btn">
            Details
          </p>
        </div>
      </div>
    </div>
  );
}
