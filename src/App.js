import { Route, Routes } from "react-router-dom";
import "./App.css";
import "./assets/css/Style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import CreateAccount from "./pages/CreateAccount";
import NewArrivals from "./pages/NewArrivals";
import BestSeller from "./pages/BestSeller";
import Sale from "./pages/Sale";
import UrbanChic from "./pages/subpages/UrbanChic";
import TimelessElegance from "./pages/subpages/TimelessElegance";
import BridalDreams from "./pages/subpages/BridalDreams";
import GracefulHeritage from "./pages/subpages/GracefulHeritage";
import Cart from "./pages/Cart";
import Maple from "./pages/subpages/Maple";
import AddStrip from "./components/AddStrip";

function App() {
  return (
    <>
      <Navbar />
      <AddStrip />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/CreateAccount" element={<CreateAccount />} />
        <Route path="/NewArrivals" element={<NewArrivals />} />
        <Route path="/BestSeller" element={<BestSeller />} />
        <Route path="/Sale" element={<Sale />} />
        <Route path="/collections/UrbanChic" element={<UrbanChic />} />
        <Route
          path="/collections/TimelessElegance"
          element={<TimelessElegance />}
        />
        <Route path="/collections/BridalDreams" element={<BridalDreams />} />
        <Route
          path="/collections/GracefulHeritage"
          element={<GracefulHeritage />}
        />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Maple" element={<Maple />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
