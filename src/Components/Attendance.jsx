import React, { useState } from "react";
import "./Attendance.css";
import Leaderboard from "./Leaderboard/Leaderboard";

const Attendance = () => {
  const [attended, setAttended] = useState("");
  const [total, setTotal] = useState("");

  const [future, setFuture] = useState(0);
  const [simulateFuture, setSimulateFuture] = useState(false);

  const baseAttended = Number(attended) || 0;
  const baseTotal = Number(total) || 0;

  // ✅ Final values (what user sees)
  const finalAttended = simulateFuture ? baseAttended + future : baseAttended;

  const finalTotal = simulateFuture ? baseTotal + future : baseTotal;

  const percentage =
    finalTotal > 0 ? ((finalAttended / finalTotal) * 100).toFixed(2) : 0;

  // ✅ Input handlers
  const handleAttendedChange = (e) => {
    const value = e.target.value;

    if (value === "") {
      setAttended("");
      return;
    }

    const num = Number(value);

    if (num >= 0) {
      if (total && num > total) {
        setAttended(total);
      } else {
        setAttended(num);
      }
    }
  };

  const handleTotalChange = (e) => {
    const value = e.target.value;

    if (value === "") {
      setTotal("");
      return;
    }

    const num = Number(value);

    if (num >= 0) {
      setTotal(num);

      if (attended > num) {
        setAttended(num);
      }
    }
  };

  // ✅ Slider handler
  const handleSliderChange = (e) => {
    const value = Number(e.target.value);

    if (simulateFuture) {
      setFuture(value);
    } else {
      setAttended(value);
    }
  };

  return (
    <div id="attendance">
      <div className="attendanceCard">
        <h2 className="attendanceTitle">Attendance Calculator</h2>

        {/* ✅ Classes Attended */}
        <label className="attendanceLabel">Classes Attended</label>
        <input
          type="number"
          min="0"
          value={simulateFuture ? finalAttended : attended}
          onChange={handleAttendedChange}
          disabled={simulateFuture}
        />

        {/* ✅ Total Classes */}
        <label className="attendanceLabel">Total Classes</label>
        <input
          type="number"
          min="0"
          value={simulateFuture ? finalTotal : total}
          onChange={handleTotalChange}
          disabled={simulateFuture}
        />

        {/* ✅ Checkbox */}
        <div style={{ marginTop: "10px" }}>
          <input
            type="checkbox"
            checked={simulateFuture}
            onChange={() => {
              setSimulateFuture(!simulateFuture);
              setFuture(0); // reset slider
            }}
          />
          <label style={{ marginLeft: "8px" }}>Simulate future classes</label>
        </div>

        {/* ✅ Slider label */}
        <label className="attendanceLabel">
          {simulateFuture
            ? "Future Classes to Attend"
            : "Adjust Attended Classes"}
        </label>

        {/* ✅ Slider */}
        <input
          type="range"
          min="0"
          max={simulateFuture ? 50 : baseTotal || 0}
          value={simulateFuture ? future : baseAttended}
          onChange={handleSliderChange}
        />

        {/* ✅ Result */}
        <div className="attendanceResult">Attendance: {percentage}%</div>
      </div>
      <div className="leaderboard">
        <Leaderboard />
      </div>
    </div>
  );
};

export default Attendance;
