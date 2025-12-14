// App.js
import { Routes, Route,  } from "react-router-dom";
import React, { useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import Header from "./Header";      // MainWebsite component
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";
import MainWebsite from "./Header";
import DroneThermography from "./Dronethermography";
import ELTesting  from "./Eltesting";
import TransmissionLine from "./TransmissionLine";
import Navbar from "./Navbar"

function App() {
  return (
    <>
    
      <Navbar />

      <Routes>
        <Route path="/" element={<MainWebsite />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/services" element={<Services />} />
        <Route path="/services/drone-thermography" element={<DroneThermography />} />
        <Route path="/services/el-testing" element={<ELTesting />} />
        <Route
          path="/services/transmission-line"
          element={<TransmissionLine />}
        />
      </Routes>
      </>
    
  );
}

export default App;