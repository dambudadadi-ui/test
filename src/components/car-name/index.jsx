
 import "./car-name.css";
function CarNames() {
  const CarBrands = [
    { name: "Ford", count: 997, sorted: "up" },
    { name: "Tesla", count: 942, sorted: "down" },
    { name: "Lexus", count: 806, sorted: "down" },
    { name: "Toyota", count: 718, sorted: "down" },
    { name: "Maserati", count: 599, sorted: "down" },
    { name: "Jaguar", count: 488, sorted: "down" },
    { name: "Cadillac", count: 431, sorted: "down" },
    { name: "Lincoln", count: 389, sorted: "down" },
    { name: "BMW", count: 997, sorted: "up" },
    { name: "Kia", count: 942, sorted: "down" },
    { name: "Audi", count: 806, sorted: "down" },
    { name: "Hyundai", count: 718, sorted: "down" },
    { name: "Mini", count: 599, sorted: "down" },
    { name: "Mercedes", count: 488, sorted: "down" },
    { name: "Subaru", count: 431, sorted: "down" },
    { name: "Polester", count: 389, sorted: "down" },
    { name: "Porche", count: 997, sorted: "up" },
    { name: "Ferrari", count: 942, sorted: "down" },
    { name: "Nissan", count: 806, sorted: "down" },
    { name: "Honda", count: 718, sorted: "down" },
    { name: "Peugeot", count: 599, sorted: "down" },
    { name: "Land Rover", count: 488, sorted: "down" },
    { name: "Genesis", count: 431, sorted: "down" },
    { name: "SsongYong", count: 389, sorted: "down" },
  ];
  return (
    <div className="CarName-container">
      <div>
        <div className="filter-container">
          <div className="filter-header">
            <p className="find-title">Find your car</p>
          </div>
          <ul className="car-list">
            {CarBrands.map((brand) => (
              <li className="car-item" key={brand.name}>
                <div className="car-info">
                  <input
                    type="checkbox"
                    id={brand.name.toLowerCase()}
                    name={brand.name.toLowerCase()}
                  />
                  <label htmlFor={brand.name.toLowerCase()}>{brand.name}</label>
                </div>
                <div className="count-and-icon">
                  <span className="count">{brand.count}</span>
                  <span
                    className={`icon ${
                      brand.sorted === "up" ? "arrow-up" : ""
                    }`}
                  >
                    {brand.sorted === "up" ? "▲" : "▼"}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  );
}
export default CarNames;
