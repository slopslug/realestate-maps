import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import ListingsPage from "./pages/ListingsPage";
import NewAdPage from "./pages/NewAdPage";
import MapPage from "./pages/MapPage";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={<HomePage />}
          />
          <Route
            path="/listings"
            element={<ListingsPage />}
          />
          <Route
            path="/new"
            element={<NewAdPage />}
          />
          <Route
            path="/map"
            element={<MapPage />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
