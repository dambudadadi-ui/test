import "./card.css";
import { Card } from "./card";
import { Auction, CardsContainerName, image } from "../array";

function CardsContainer({ topCorner }) {
  return (
    <>
      <div className={topCorner ? "cards-container-round" : "cards-container"}>
        <div className="title">
          <h1 className="hyundai-title">{CardsContainerName[0]}</h1>
        </div>
        <div className="auction-links">
          <p className="auction-link" href="#">
            {Auction[0]}
          </p>
          <p className="auction-link-2" href="#">
            {Auction[1]}
          </p>
          <p className="auction-link" href="#">
            {Auction[2]}
          </p>
        </div>
        <div className="line" />

        <div className="card-row">
          {image.map((imgSrc, index) => (
            <Card key={index} img={imgSrc} />
          ))}
        </div>
        <div className="buttons-container">
          <button className="prev-button">{"<"}</button>
          <button className="next-button">{">"}</button>
        </div>
      </div>
    </>
  );
}

export { CardsContainer };
