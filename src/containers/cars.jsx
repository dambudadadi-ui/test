import "../App.css";
import Header from "../components/header";
import Home from "../components/home-section-car";
import CarNames from "../components/car-name";
import CarsFilter from "../components/car-filter";
import ColorNames from "../components/color-section";
import CityNames from "../components/city-section";
import LastPart from "../components/last-section";

function App() {
  return (
    <div>
      <Header />
      <Home />
      <CarNames />
      <CarsFilter />
      <ColorNames />
      <CityNames />
      <LastPart />
    </div>
  );
}

export default App;
