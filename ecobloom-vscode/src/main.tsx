
import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Routes, Route } from "react-router-dom";

import EcoBloom from "./EcoBloom";
import Navbar from "./components/Navbar";
import UpcyclingIdeas from "./pages/UpcyclingIdeas";
import RecyclingGuide from "./pages/RecyclingGuide";
import RecyclingQuiz from "./pages/RecyclingQuiz";
import AdminIdeas from "./AdminIdeas";
import Marketplace from "./pages/Marketplace";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<EcoBloom />} />

        <Route path="/ideas" element={<UpcyclingIdeas />} />

        <Route path="/recycling" element={<RecyclingGuide />} />

        <Route path="/marketplace" element={<Marketplace />} />

        <Route path="/quiz" element={<RecyclingQuiz />} />

        <Route path="/admin/ideas" element={<AdminIdeas />} />
      </Routes>

    </HashRouter>
  </React.StrictMode>
);
