import { createBrowserRouter, RouterProvider } from "react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import RooLayout from "./Layout/RooLayout";
import Home from "./Pages/Home";
import PlantDetails from "./Pages/PlantDetails";
import axios from "axios";
import LoadingSpinner from "./Components/LoadingSpinner";
import Cart from "./Pages/Cart";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RooLayout,
    hydrateFallbackElement: <LoadingSpinner></LoadingSpinner>,
    children: [
      {
        index: true,
        element: <Home></Home>,
        loader: () => fetch("https://openapi.programming-hero.com/api/plants"),
      },
      {
        path: "/home",
        Component: Home,
        loader: () => fetch("https://openapi.programming-hero.com/api/plants"),
      },

      {
        path: "/contact",
        element: <Contact></Contact>,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/plant-details/:id",
        Component: PlantDetails,
        loader: ({ params }) =>
          axios(`https://openapi.programming-hero.com/api/plant/${params.id}`),
      },
      {
        path: "/cart",
        Component: Cart,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
