import "./help-section.css";

function HelpSection() {
  return (
    <div className="help-section">
      <div className="help-title-section">
        <h1 className="help-title">Need help? Talk to our expert.</h1>
        <p className="help-title-assistan">
          Talk to our experts or browse more cars.
        </p>
      </div>
      <div className="buttons-section">
        <button className="contact-btn">Contact us.</button>
        <button className="phone-num-btn">+966 544-602-304</button>
      </div>
      
    </div>
  );
}

export default HelpSection;
