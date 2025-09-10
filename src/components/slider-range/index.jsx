import "./slider-range.css";

function RangeFilters() {
  return <div className="range-filters"></div>;
}

function RangeFilter() {
  return (
    <div>
      <div className="range-filter">
  

        <div className="slider-container">
          <input type="range" className="thumb thumb-left" />
          <input type="range" className="thumb thumb-right" />
          <div className="slider-track"></div>
        </div>
      </div>

      <Boxes />
    </div>
  );
}
export function Boxes() {

  return (
    <div>
      <p className="minimum" type="text">
        $0
      </p>
      <p className="maxmimum" type="text">
        $500,000
      </p>
    </div>
  );
}
export function YearFilter() {
  return (
    <div>
      <h3 className="Year">Year</h3>
      <div className="select-wrapper">
        <select className="min-year">
          <option value="">Min Year</option>
        </select>

        <select className="max-year">
          <option value="">Max Year</option>
        </select>
      </div>
    </div>
  );
}

export default RangeFilter;
export { RangeFilters };
