import { Contact } from "lucide-react";
import About from "./Components/Server/About";
import Header from "./Components/Client/Header";
import Hero from "./Components/Server/Hero";
import Loader from "./Components/Client/Loader";
import Portfolio from "./Components/Server/Portfolio";
import Services from "./Components/Server/Services";
import Footer from "./Components/Server/Footer";
import CommonComponent from "./Components/Server/CommonComponent";

export default function Main() {
  return (
    <>
      <Loader />
      <CommonComponent>
        <main>
          <div id="home">
            <Hero />
          </div>
          <div id="about">
            <About />
          </div>
          <div id="services">
            <Services />
          </div>
          <div id="portfolio">
            <Portfolio />
          </div>
          <div id="contact">
            <Contact />
          </div>
        </main>
      </CommonComponent>
    </>
  );
}
