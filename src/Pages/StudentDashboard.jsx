import React from "react";
import HeroSection from "../Components/HeroSection/HeroSection";
import StudentCard from "../Components/Cards/StudentCard";
import SubjectData from "../ExternalData/SubjectData";
import "./StudentDashboard.css";

const StudentDashboard = () => {
  return (
    <div className="dashboard">
      <HeroSection />

      <div className="dashboard-content">
        <h2 className="section-title">Your Subjects</h2>

        <div className="card-grid">
          {SubjectData.map((item) => (
            <StudentCard
              key={item.id}
              subject={item.subject}
              attendance={item.attendance}
              marks={item.marks}
              faculty={item.faculty}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
