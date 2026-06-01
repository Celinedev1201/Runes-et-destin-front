import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import "./index.css";

import PublicLayout from "./layouts/PublicLayout";
import Home from "./pages/public/Home";
import TirageGratuit from "./pages/membres/TirageGratuit";
import TiragesPremium from "./pages/membres/TiragesPremium";
import GlossaireDesRunes from "./pages/public/GlossaireDesRunes";
import APropos from "./pages/public/APropos";
import Inscription from "./pages/public/Inscription";
import Connexion from "./pages/public/Connexion";
import Panier from "./pages/public/Panier";
import DashboardMembre from "./pages/membres/DashboardMembre";
import TestApi from "./pages/public/TestApi";

const membre = false;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="/test-api" element={<TestApi />} />
          <Route
            path="/tirage-gratuit"
            element={
              membre ? <TirageGratuit /> : <Navigate to="/inscription" />
            }
          />
          <Route
            path="/tirages-premium"
            element={
              membre ? <TiragesPremium /> : <Navigate to="/inscription" />
            }
          />
          <Route path="/glossaire-des-runes" element={<GlossaireDesRunes />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/connexion" element={<Connexion />} />
          <Route
            path="/dashboard-membre"
            element={
              membre ? <DashboardMembre /> : <Navigate to="/connexion" />
            }
          />
          <Route path="/panier" element={<Panier />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
