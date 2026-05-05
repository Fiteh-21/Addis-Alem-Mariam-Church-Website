import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Museum from "./components/Museum/Museum";
import ServiceInfo from "./components/ServiceInfo/ServiceInfo";
import Gallery from "./components/Gallery/Gallery";
import Giving from "./components/Giving/Giving";
import Footer from "./components/Footer/Footer";
import "./index.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Museum />
      <ServiceInfo />
      <Gallery />
      <Giving />
      <Footer />
    </div>
  );
}

export default App;
