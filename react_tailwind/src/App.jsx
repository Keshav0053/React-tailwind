import { useState } from "react";
import "./App.css";
import Home from "./Component/Home";
import Navbar from "./Component/Navbar"; 
import Content from "./Component/Content";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<h1 className="text-3xl">About Page</h1>} />

        <Route path="/content" element={<Content />} />
      </Routes>
    </>
  );
}

export default App;
