import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";

import PublicLayout from "./layouts/PublicLayout";
import GuestRoute from "./components/routes/GuestRoute";
import ProtectedRoute from "./components/routes/ProtectedRoute";

import Accueil from "./pages/public/Accueil";
import TestApi from "./pages/public/TestApi";
import GlossaireDesRunes from "./pages/public/GlossaireDesRunes";
import APropos from "./pages/public/APropos";
import Inscription from "./pages/public/Inscription";
import Connexion from "./pages/public/Connexion";
import Panier from "./pages/public/Panier";

import TirageGratuit from "./pages/membres/TirageGratuit";
import TiragesPremium from "./pages/membres/TiragesPremium";
import DashboardMembre from "./pages/membres/DashboardMembre";

import TestProtected from "./pages/public/TestProtected";

import AdminLayout from "./layouts/AdminLayout";
import DashboardAdmin from "./pages/admin/DashboardAdmin";
import UsersAdmin from "./pages/admin/UsersAdmin";
import RunesManagement from "./pages/admin/RunesManagement";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Accueil />} />
          <Route path="/test-api" element={<TestApi />} />
          <Route path="/test-protected" element={<TestProtected />} />
          <Route path="/glossaire-des-runes" element={<GlossaireDesRunes />} />
          <Route path="/a-propos" element={<APropos />} />

          <Route
            path="/inscription"
            element={
              <GuestRoute>
                <Inscription />
              </GuestRoute>
            }
          />

          <Route
            path="/connexion"
            element={
              <GuestRoute>
                <Connexion />
              </GuestRoute>
            }
          />
          <Route path="/panier" element={<Panier />} />

          <Route
            path="/tirage-gratuit"
            element={
              <ProtectedRoute>
                <TirageGratuit />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tirages-premium"
            element={
              <ProtectedRoute>
                <TiragesPremium />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard-membre"
            element={
              <ProtectedRoute role="member">
                <DashboardMembre />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardAdmin />} />
            <Route path="/admin/users" element={<UsersAdmin />} />
            <Route path="/admin/runes" element={<RunesManagement />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
