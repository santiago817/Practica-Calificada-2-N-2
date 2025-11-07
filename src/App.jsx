import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchPredetermined from "./SearchPredetermined";
import Footer from "./Footer";

export default function App() {
  return (
    <Router>
      <div className="max-w-5xl mx-auto px-4 text-center mt-30">
        <h1 className="text-5xl md:text-7xl font-bold font-serif italic mb-10 text-[#051c33]">
          Snap Shot
        </h1>

        <Routes>
          <Route path="/search/:query" element={<SearchPredetermined />} />

          <Route
            path="/Mountains"
            element={<SearchPredetermined category="Mountains" />}
          />
          <Route
            path="/Beaches"
            element={<SearchPredetermined category="Beaches" />}
          />
          <Route
            path="/Birds"
            element={<SearchPredetermined category="Birds" />}
          />
          <Route
            path="/Food"
            element={<SearchPredetermined category="Food" />}
          />

          <Route
            path="/"
            element={<SearchPredetermined category="Mountains" />}
          />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
