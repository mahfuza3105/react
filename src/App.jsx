import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/home";
import "./App.css";
import {About , Products , Recipes} from './pages'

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


