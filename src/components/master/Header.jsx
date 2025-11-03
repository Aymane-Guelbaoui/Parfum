import React from "react";
import {
  createBrowserRouter,
  NavLink,
  RouterProvider,
  Outlet,
  BrowserRouter,
} from "react-router";
import Accueil from "../pages/Accueil";
import Apropos from "../pages/Apropos";
import Contact from "../pages/Contact";
import Produits from "../pages/Produits/Produits";
import DetailsProduits from "../pages/Produits/DetailsProduits";

export default function Header() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Accueil />,
        },
        {
          path: "Apropos",
          element: <Apropos />,
        },
        {
          path: "Produits",
          element: <Produits />,
        },
        {
          path: "Produits/:id",
          element: <DetailsProduits />,
        },
        {
          path: "Contact",
          element: <Contact />,
        },
      ],
    },
  ]);

  function Layout() {
    return (
      <div className="container-flex">
        <nav className="nav justify-content-end py-3 p-5  bg-primary text-white">
          <NavLink to="/" className="nav-link text-light">
            Accueil
          </NavLink>
          <NavLink to="Apropos" className="nav-link text-light">
            Apropos
          </NavLink>
          <NavLink to="Produits" className="nav-link text-light">
            Produits
          </NavLink>
          <NavLink to="Contact" className="nav-link text-light">
            Contact
          </NavLink>
        </nav>
        <div className="container p-2">
          <Outlet />
        </div>
      </div>
    );
  }

  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  );
}
