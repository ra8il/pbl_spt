import React, { useMemo } from "react";
import "./Leaderboard.css";

/* SAMPLE DATA (replace with API later) */
const studentsData = [
  {
    id: 1,
    name: "Aarav Sharma",
    attendance: 92,
    marks: 88,
    assignments: 95,
  },
  {
    id: 2,
    name: "Diya Verma",
    attendance: 98,
    marks: 91,
    assignments: 90,
  },
  {
    id: 3,
    name: "Rohan Mehta",
    attendance: 85,
    marks: 93,
    assignments: 88,
  },
  {
    id: 4,
    name: "Ananya Singh",
    attendance: 90,
    marks: 85,
    assignments: 92,
  },
  {
    id: 5,
    name: "Kabir Jain",
    attendance: 88,
    marks: 82,
    assignments: 85,
  },
  {
    id: 6,
    name: "Ishita Kapoor",
    attendance: 95,
    marks: 80,
    assignments: 89,
  },
  {
    id: 7,
    name: "Arjun Patel",
    attendance: 84,
    marks: 87,
    assignments: 83,
  },
  {
    id: 8,
    name: "Meera Nair",
    attendance: 91,
    marks: 79,
    assignments: 88,
  },
  {
    id: 9,
    name: "Vivaan Gupta",
    attendance: 86,
    marks: 84,
    assignments: 82,
  },
  {
    id: 10,
    name: "Sneha Reddy",
    attendance: 89,
    marks: 83,
    assignments: 86,
  },
];

/* CALCULATE SCORE */
const calculateScore = (s) => {
  return Math.round(s.attendance * 0.3 + s.marks * 0.4 + s.assignments * 0.3);
};

const Leaderboard = () => {
  const topStudents = useMemo(() => {
    return [...studentsData]
      .map((s) => ({ ...s, score: calculateScore(s) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
  }, []);

  const getRankClass = (index) => {
    if (index === 0) return "diamond";
    if (index === 1) return "gold";
    if (index === 2) return "silver";
    return "";
  };

  const getRankLabel = (index) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return `#${index + 1}`;
  };

  return (
    <div className="leaderboard-wrapper">
      <div className="leaderboard-card">
        <h2>🏆 Top Performers</h2>

        <div className="leaderboard-list">
          {topStudents.map((student, index) => (
            <div
              key={student.id}
              className={`leaderboard-item ${getRankClass(index)}`}
            >
              {/* RANK */}
              <div className="rank">{getRankLabel(index)}</div>

              {/* INFO */}
              <div className="student-info">
                <h3>{student.name}</h3>
                <p>
                  Attendance: {student.attendance}% • Marks: {student.marks}% •
                  Assignments: {student.assignments}%
                </p>
              </div>

              {/* SCORE */}
              <div className="score">{student.score}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
