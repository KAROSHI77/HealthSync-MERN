import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Activity from "./pages/Activity";
import Diet from "./pages/Diet";
import Marketplace from "./pages/Marketplace";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/activity" element={<Activity />} />
        <Route path="/diet" element={<Diet />} />
        <Route path="/market" element={<Marketplace />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
