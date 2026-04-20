import { Routes, Route } from "react-router-dom";
import NavBar from "./Components/NavBar";
import SignUp from "./Pages/SignUp";
import Login from "./Pages/Login";
import RoleSelection from "./Components/RoleSelector/RoleSelection";

import Footer from "./Components/Footer";
import "./App.css";
import StudentDashboard from "./Pages/StudentDashboard";
import Attendance from "./Components/Attendance";
import TeacherSignUp from "./Components/SignUp/TeacherSignUp";
import TeacherLogin from "./Components/SignIn/TeacherLogin";
import TeacherDashboard from "./Pages/TeacherDashboard";
import NotesUpload from "./Components/Notes/NotesUpload";
import Pomodoro from "./Components/Pomodoro/Pomodoro";
import AdminDashboard from "./Pages/AdminDashboard";
import AdminSignUp from "./Components/SignUp/AdminSignUp";
import AdminLogin from "./Components/SignIn/AdminLogin";
import Profile from "./Components/Profile/Profile";

function App() {
  return (
    <div className="app-wrapper">
      <NavBar />
      <div className="content-body">
        <div className="page-container">
          <Routes>
            <Route path="/" element={<RoleSelection />} />
            <Route path="/SignUp" element={<SignUp />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/Student" element={<StudentDashboard />} />
            <Route path="/Attendance" element={<Attendance />} />
            <Route path="/TeacherSignUp" element={<TeacherSignUp />} />
            <Route path="/TeacherLogin" element={<TeacherLogin />} />
            <Route path="/AdminSignUp" element={<AdminSignUp />} />
            <Route path="/AdminLogin" element={<AdminLogin />} />
            <Route path="/Teacher" element={<TeacherDashboard />} />
            <Route path="/Notes" element={<NotesUpload />} />
            <Route path="/Pomodoro" element={<Pomodoro />} />
            <Route path="/Admin" element={<AdminDashboard />} />
            <Route path="/Profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
      <Footer className="main-footer" />
    </div>
  );
}

export default App;
