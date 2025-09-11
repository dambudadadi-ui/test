import "./cars-in-car-page.css";
import Card  from "./card.jsx";
import  CarPageImage  from "../array";

function CardsContainer() {
  return (
    <>
      <div className="cards-containers">

        <div className="card-rows">
          {CarPageImage.map((imgSrca, index) => (      
            <Card key={index} img={imgSrca} />
          ))}
        </div>
      </div>
    </>
  );
}

export default CardsContainer ;
