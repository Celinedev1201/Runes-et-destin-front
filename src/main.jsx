import { StrictMode } from "react";
import { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";

import PublicLayout from "./layouts/PublicLayout";
import MemberLayout from "./layouts/MemberLayout";
import AdminLayout from "./layouts/AdminLayout";

import GuestRoute from "./components/routes/GuestRoute";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import Accueil from "./pages/public/Accueil";
import { HelmetProvider } from "react-helmet-async";

const DEV = import.meta.env.DEV;

const VerificationEmail = lazy(
  () => import("./pages/public/VerificationEmail"),
);
const ConfirmDeleteAccount = lazy(
  () => import("./pages/public/ConfirmDeleteAccount"),
);
const TestApi = DEV ? lazy(() => import("./pages/public/TestApi")) : null;
const GlossaireDesRunes = lazy(
  () => import("./pages/public/GlossaireDesRunes"),
);
const RuneDetails = lazy(() => import("./pages/public/RuneDetails"));
const APropos = lazy(() => import("./pages/public/APropos"));
const Inscription = lazy(() => import("./pages/public/Inscription"));
const Connexion = lazy(() => import("./pages/public/Connexion"));
const MotDePasseOublie = lazy(() => import("./pages/public/MotDePasseOublie"));
const ResetPassword = lazy(() => import("./pages/public/ResetPassword"));
const Panier = lazy(() => import("./pages/public/Panier"));
const TestProtected = DEV
  ? lazy(() => import("./pages/public/TestProtected"))
  : null;
const TirageDuJour = lazy(() => import("./pages/public/TirageDuJour"));

const TirageGratuit = lazy(() => import("./pages/membres/TirageGratuit"));
const TiragesPremium = lazy(() => import("./pages/membres/TiragesPremium"));
const DashboardMembre = lazy(() => import("./pages/membres/DashboardMembre"));
const ChangePasswordPage = lazy(
  () => import("./pages/membres/ChangePasswordPage"),
);
const DeleteAccountPage = lazy(
  () => import("./pages/membres/DeleteAccountPage"),
);

const DashboardAdmin = lazy(() => import("./pages/admin/DashboardAdmin"));
const UsersAdmin = lazy(() => import("./components/tables/UsersAdmin"));
const RunesManagement = lazy(() => import("./pages/admin/RunesManagement"));
const DrawAdmin = lazy(() => import("./components/pages/admin/DrawAdmin"));

const routeFallback = <div className="min-h-screen bg-[#070F24]" />;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <Suspense fallback={routeFallback}>
          <Routes>
            <Route path="/" element={<PublicLayout />}>
              <Route index element={<Accueil />} />

              {DEV && <Route path="test-api" element={<TestApi />} />}
              {DEV && (
                <Route path="test-protected" element={<TestProtected />} />
              )}
              <Route path="tirage-du-jour" element={<TirageDuJour />} />

              <Route
                path="verification-email/:token"
                element={<VerificationEmail />}
              />

              <Route
                path="confirmation-suppression-compte/:token"
                element={<ConfirmDeleteAccount />}
              />

              <Route
                path="mot-de-passe-oublie"
                element={<MotDePasseOublie />}
              />

              <Route path="reset-password/:token" element={<ResetPassword />} />

              <Route
                path="glossaire-des-runes"
                element={<GlossaireDesRunes />}
              />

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
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);
