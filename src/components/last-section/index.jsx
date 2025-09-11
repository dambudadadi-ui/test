import "./last-section.css";
function lastPart() {
  return (
    <div className="Lastpart-container">
<p className="options">Options</p>
<p className="email-title ">Advertisement Number</p>
<input placeholder='Enter advertisement numbers...' className="input-last-part" type="text" />
<button className="plus-btn">+</button>
<p className="mini-title">Paste multiple numbers separated by spaces,</p>
<p className="mini-title-2">commas, or underscores</p>
<p className="reset"><span className="red">↺</span> Reset all filters</p>
<button className="apply-btn">Apply Filters</button>
    </div>
  );
}
export default lastPart;
