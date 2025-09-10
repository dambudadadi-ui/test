import "./car-filters.css";
import RangeFilter, { YearFilter } from "../slider-range";

function CarFilter() {
  const sellTypes = [
    { name: "Auction", count: 997, sorted: "up" },
    { name: "Buy Now", count: 942, sorted: "down" },
  ];

  const transmissions = [
    { name: "Automatic", count: 520, sorted: "up" },
    { name: "Manual", count: 310, sorted: "down" },
  ];

  const fuels = [
    { name: "Gasoline", count: 400, sorted: "up" },
    { name: "LPG", count: 555, sorted: "up" },
    { name: "Diesel", count: 250, sorted: "down" },
    { name: "Electric", count: 150, sorted: "up" },
    { name: "Unspecified", count: 150, sorted: "up" },
    { name: "Hybrid", count: 150, sorted: "up" },
  ];

  const vehicleTypes = [
    { name: "Sedan", count: 400, sorted: "up" },
    { name: "SUV", count: 555, sorted: "up" },
    { name: "Hatchback/Wagon", count: 250, sorted: "down" },
    { name: "Van", count: 150, sorted: "up" },
    { name: "Coupe/Sport", count: 150, sorted: "up" },
    { name: "Pickup/Truck", count: 150, sorted: "up" },
    { name: "Other", count: 150, sorted: "up" },
    { name: "Unspecified", count: 150, sorted: "up" },
  ];
  const RangeFilterName = ["Price Range ", "Kilometer", "Number of Passengers"];
  return (
    <div className="cars-filter-container">
      <YearFilter />
      <h3 className="sell-type">Sell Type</h3>
      <FilterList items={sellTypes} />

      <h3 className="sell-type">Transmission</h3>
      <FilterList items={transmissions} />

      <h3 className="sell-type">Fuel Type</h3>
      <FilterList items={fuels} />

      <h3 className="sell-type">Vehicle Type</h3>
      <FilterList items={vehicleTypes} />
      <h2 className="price-title">{RangeFilterName[0]}</h2>
      <RangeFilter />
      <h2 className="price-title">{RangeFilterName[1]}</h2>
      <RangeFilter />
      <h2 className="price-title">{RangeFilterName[2]}</h2>
      <RangeFilter />
    </div>
  );
}

function FilterList({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="carname-container">
      <div className="filter-container">
        <ul className="car-list">
          {items.map((item) => (
            <li className="car-item" key={item.name}>
              <div className="car-info">
                <input
                  type="checkbox"
                  id={item.name.toLowerCase()}
                  name={item.name.toLowerCase()}
                />
                <label htmlFor={item.name.toLowerCase()}>{item.name}</label>
              </div>
              <div className="count-and-icons">
                <span className="count">{item.count}</span>
                <span
                  className={`icon ${
                    item.sorted === "up" ? "arrow-up" : "arrow-down"
                  }`}
                >
                  {item.sorted === "up" ? "▲" : "▼"}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CarFilter;
