import "./city-section.css";
function CityNames() {
  const CarBrands = [
    { name: "Gyeonggi", count: 997, sorted: "up" },
    { name: "Seoul", count: 942, sorted: "down" },
    { name: "Daegu", count: 806, sorted: "down" },
    { name: "Busan", count: 718, sorted: "down" },
    { name: "incheon", count: 599, sorted: "down" },
    { name: "Daejeon", count: 488, sorted: "down" },
    { name: "Gwangju", count: 431, sorted: "down" },
    { name: "Jeonbuk", count: 389, sorted: "down" },
    { name: "Gyeongnam", count: 997, sorted: "up" },
    { name: "Chungnam", count: 942, sorted: "down" },
    { name: "Ulsan", count: 806, sorted: "down" },
    { name: "Chungbuk", count: 718, sorted: "down" },
    { name: "Gyeongbuk", count: 599, sorted: "down" },
    { name: "Gangwon", count: 488, sorted: "down" },
    { name: "Jeonnam", count: 431, sorted: "down" },
    { name: "Jeju", count: 389, sorted: "down" },
    { name: "Sejong", count: 997, sorted: "up" },
    { name: "Unspecified", count: 942, sorted: "down" },
  ];
  return (
    <div className="ColorName-container">
      <div>
        <div className="filter-container">
          <div className="filter-header">
            <p className="find-title">City</p>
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
export default CityNames;
