import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";

import GuestRoute from "./components/routes/GuestRoute";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import VerificationEmail from "./pages/public/VerificationEmail";

import Accueil from "./pages/public/Accueil";
import TestApi from "./pages/public/TestApi";
import GlossaireDesRunes from "./pages/public/GlossaireDesRunes";
import RuneDetails from "./pages/public/RuneDetails";
import APropos from "./pages/public/APropos";
import Inscription from "./pages/public/Inscription";
import Connexion from "./pages/public/Connexion";
import MotDePasseOublie from "./pages/public/MotDePasseOublie";
import ResetPassword from "./pages/public/ResetPassword";
import Panier from "./pages/public/Panier";
import TestProtected from "./pages/public/TestProtected";
import TirageDuJour from "./pages/public/TirageDuJour";

import TirageGratuit from "./pages/membres/TirageGratuit";
import TiragesPremium from "./pages/membres/TiragesPremium";
import DashboardMembre from "./pages/membres/DashboardMembre";

import DashboardAdmin from "./pages/admin/DashboardAdmin";
import UsersAdmin from "./components/tables/UsersAdmin";
import RunesManagement from "./pages/admin/RunesManagement";
import DrawsAdmin from "./components/pages/admin/DrawAdmin";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Accueil />} />

          <Route path="test-api" element={<TestApi />} />
          <Route path="test-protected" element={<TestProtected />} />
          <Route path="tirage-du-jour" element={<TirageDuJour />} />

          <Route
            path="verification-email/:token"
            element={<VerificationEmail />}
          />

          <Route path="mot-de-passe-oublie" element={<MotDePasseOublie />} />
          <Route path="reset-password/:token" element={<ResetPassword />} />
          <Route path="glossaire-des-runes" element={<GlossaireDesRunes />} />
          <Route path="glossaire-des-runes/:id" element={<RuneDetails />} />
          <Route path="a-propos" element={<APropos />} />
          <Route path="panier" element={<Panier />} />

          <Route
            path="inscription"
            element={
              <GuestRoute>
                <Inscription />
              </GuestRoute>
            }
          />

          <Route
            path="connexion"
            element={
              <GuestRoute>
                <Connexion />
              </GuestRoute>
            }
          />

          <Route
            path="tirage-gratuit"
            element={
              <ProtectedRoute>
                <TirageGratuit />
              </ProtectedRoute>
            }
          />

          <Route
            path="tirages-premium"
            element={
              <ProtectedRoute>
                <TiragesPremium />
              </ProtectedRoute>
            }
          />

          <Route
            path="dashboard-membre"
            element={
              <ProtectedRoute role="member">
                <DashboardMembre />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardAdmin />} />
          <Route path="users" element={<UsersAdmin />} />
          <Route path="runes" element={<RunesManagement />} />
          <Route path="tirages" element={<DrawsAdmin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
