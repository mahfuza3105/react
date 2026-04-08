import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/home";
import About from "./components/navbar/about";
import Products from "./components/navbar/products";
import Recipes from "./components/navbar/recipes";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/products",
    element: <Products />,
  },
  {
    path: "/recipes",
    element: <Recipes />,
  }
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;