import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import ProtectedRoute from "../../src/components/routes/ProtectedRoute.jsx";
import GuestRoute from "../../src/components/routes/GuestRoute.jsx";
import { saveAuth } from "../../src/services/AuthService.jsx";

function show(element) {
  render(<MemoryRouter initialEntries={["/zone"]}><Routes>
    <Route path="/zone" element={element} />
    <Route path="/connexion" element={<p>Connexion demandée</p>} />
    <Route path="/admin" element={<p>Tableau administrateur</p>} />
    <Route path="/dashboard-membre" element={<p>Tableau membre</p>} />
  </Routes></MemoryRouter>);
}

describe("Protection des pages", () => {
  it("redirige un visiteur anonyme", () => {
    show(<ProtectedRoute><p>Contenu privé</p></ProtectedRoute>);
    expect(screen.getByText("Connexion demandée")).toBeVisible();
    expect(screen.queryByText("Contenu privé")).not.toBeInTheDocument();
  });
  it("autorise un membre connecté sur une page privée", () => {
    saveAuth({ id: 1, role: "member" }, "jwt");
    show(<ProtectedRoute><p>Contenu privé</p></ProtectedRoute>);
    expect(screen.getByText("Contenu privé")).toBeVisible();
  });
  it("refuse une page admin au membre", () => {
    saveAuth({ id: 1, role: "member" }, "jwt");
    show(<ProtectedRoute role="admin"><p>Contenu admin</p></ProtectedRoute>);
    expect(screen.getByText("Connexion demandée")).toBeVisible();
  });
  it("autorise le rôle administrateur attendu", () => {
    saveAuth({ id: 1, role: "admin" }, "jwt");
    show(<ProtectedRoute role="admin"><p>Contenu admin</p></ProtectedRoute>);
    expect(screen.getByText("Contenu admin")).toBeVisible();
  });
  it.each([["member", "Tableau membre"], ["admin", "Tableau administrateur"]])("éloigne un utilisateur connecté de l'inscription (%s)", (role, destination) => {
    saveAuth({ id: 1, role }, "jwt");
    show(<GuestRoute><p>Inscription publique</p></GuestRoute>);
    expect(screen.getByText(destination)).toBeVisible();
  });
  it("laisse un visiteur accéder à l'inscription", () => {
    show(<GuestRoute><p>Inscription publique</p></GuestRoute>);
    expect(screen.getByText("Inscription publique")).toBeVisible();
  });
});
