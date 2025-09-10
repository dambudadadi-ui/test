import Header from "../components/header";
import "../App.css";
import HomeSection from "../components/home-section";
import { CardsContainer } from "../components/card";
import Brands from "../components/brands";
import HelpSection from "../components/help-section";
import Footer from "../components/footer";

function App() {
  return (
    <div>
      <Header />
      <HomeSection />
      <CardsContainer topCorner={true} />
      <CardsContainer />
      <Brands />
      <CardsContainer />
      <CardsContainer />
      <HelpSection />
      <Footer />
    </div>
  );
}

export default App;
