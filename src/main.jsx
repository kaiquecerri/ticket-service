import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Chamadas from "./Chamadas.jsx";
import { createHashRouter, RouterProvider } from "react-router-dom";
import NovaSenha from "./NovaSenha.jsx";
import Administracao from "./Administracao.jsx";
import SenhaGerada from "./SenhaGerada.jsx";

let router = createHashRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/chamadas",
    Component: Chamadas,
  },
  {
    path: "/novasenha",
    Component: NovaSenha,
  },
  {
    path: "/administracao",
    Component: Administracao,
  },
  {
    path: "/senhagerada",
    Component: SenhaGerada,
  }
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
