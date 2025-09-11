import "./brands.css";
import imageClone,{ brandName } from "../array/array-help.js";

function Brandsbox({ src, name }) {
  return (
    <div className="brandsbox">
      <img src={src} alt={name} className="brandsbox-image" />
      <p>{name}</p>
    </div>
  );
}

function Brands() {
  return (
    <>
      <div className="brands-background">
        <div className="brands-container">
          <h1 className="brands-title">Explore Our Premium Brands</h1>

          <div className="brandsbox-container">
            {imageClone.map((imageSrc, index) => (
              <Brandsbox key={index} src={imageSrc} name={brandName[index]} />
            ))}
          </div>
        </div>
      </div>
      <div className="buttons-container-brands">
        <button className="prev-button-brands">{"<"}</button>
        <button className="next-button-brands">{">"}</button>
      </div>
    </>
  );
}

export default Brands;
export { Brandsbox };
