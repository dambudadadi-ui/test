import "./color-section.css";
function ColorNames() {
  const CarBrands = [
    { name: "🔴Red", count: 997, sorted: "up" },
    { name: "🔵Blue", count: 942, sorted: "down" },
    { name: "🟢Green", count: 806, sorted: "down" },
    { name: "🟡Yellow", count: 718, sorted: "down" },
    { name: "⚪white", count: 599, sorted: "down" },
    { name: "🟣Purple", count: 488, sorted: "down" },
    { name: "🟠Orange", count: 431, sorted: "down" },
    { name: "⚫Black", count: 389, sorted: "down" },
    { name: "🟤Brown", count: 997, sorted: "up" },
    { name: "🔴Red", count: 942, sorted: "down" },
    { name: "🔵Blue", count: 806, sorted: "down" },
    { name: "🟢Green", count: 718, sorted: "down" },
    { name: "🟡Yellow", count: 599, sorted: "down" },
    { name: "⚪white", count: 488, sorted: "down" },
    { name: "🟣Purple", count: 431, sorted: "down" },
    { name: "🟠Orange", count: 389, sorted: "down" },
    { name: "⚫Black", count: 997, sorted: "up" },
    { name: "🟤Brown", count: 942, sorted: "down" },
    { name: "🔴Red", count: 806, sorted: "down" },
    { name: "🔵Blue", count: 718, sorted: "down" },
    { name: "🟢Green", count: 599, sorted: "down" },
    { name: "🟡Yellow", count: 488, sorted: "down" },
    { name: "⚪white", count: 431, sorted: "down" },
    { name: "🟣Purple", count: 389, sorted: "down" },
  ];
  return (
    <div className="ColorName-container">
      <div>
        <div className="filter-container">
          <div className="filter-header">
            <p className="find-title">Color</p>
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
export default ColorNames;
