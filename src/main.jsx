import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";

import PublicLayout from "./layouts/PublicLayout";
import MemberLayout from "./layouts/MemberLayout";
import AdminLayout from "./layouts/AdminLayout";

import GuestRoute from "./components/routes/GuestRoute";
import ProtectedRoute from "./components/routes/ProtectedRoute";

import VerificationEmail from "./pages/public/VerificationEmail";
import ConfirmDeleteAccount from "./pages/public/ConfirmDeleteAccount";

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
import ChangePasswordPage from "./pages/membres/ChangePasswordPage";
import DeleteAccountPage from "./pages/membres/DeleteAccountPage";

import DashboardAdmin from "./pages/admin/DashboardAdmin";
import UsersAdmin from "./components/tables/UsersAdmin";
import RunesManagement from "./pages/admin/RunesManagement";
import DrawAdmin from "./components/pages/admin/DrawAdmin";
import { HelmetProvider } from "react-helmet-async";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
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

          <Route
            path="confirmation-suppression-compte/:token"
            element={<ConfirmDeleteAccount />}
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
        </Route>

        <Route
          path="/dashboard-membre"
          element={
            <ProtectedRoute role="member">
              <MemberLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardMembre />} />

          <Route
            path="modifier-mot-de-passe"
            element={<ChangePasswordPage />}
          />

          <Route path="supprimer-compte" element={<DeleteAccountPage />} />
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

          <Route path="tirages" element={<DrawAdmin />} />
        </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
