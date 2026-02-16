import { Routes, Route } from "react-router-dom";
import NavBar from "./Components/NavBar";
import SignUp from "./Pages/SignUp";
import Login from "./Pages/Login";
import RoleSelection from "./Components/RoleSelection";
import Footer from "./Components/Footer";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<RoleSelection />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
