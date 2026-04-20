import React, { useEffect, useRef, useState } from "react";
import "./Pomodoro.css";

const Pomodoro = () => {
  const [mode, setMode] = useState("focus");
  const [isRunning, setIsRunning] = useState(false);

  const [durations, setDurations] = useState({
    focus: 25,
    short: 5,
    long: 15,
  });

  const [secondsLeft, setSecondsLeft] = useState(durations.focus * 60);

  const [progress, setProgress] = useState(1);

  const startRef = useRef(null);
  const pauseOffset = useRef(0);
  const frameRef = useRef(null);

  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("pomodoro-history")) || {},
  );

  /* ================= TIMER ================= */

  useEffect(() => {
    if (!isRunning) {
      cancelAnimationFrame(frameRef.current);
      return;
    }

    const total = durations[mode] * 60;

    const animate = (time) => {
      if (!startRef.current) {
        startRef.current = time - pauseOffset.current;
      }

      const elapsed = (time - startRef.current) / 1000;
      const remaining = Math.max(total - elapsed, 0);

      setSecondsLeft(remaining);
      setProgress(remaining / total);

      if (remaining > 0) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        handleComplete();
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameRef.current);
  }, [isRunning, mode]);

  /* ================= CONTROLS ================= */

  const toggleTimer = () => {
    if (isRunning) {
      pauseOffset.current = durations[mode] * 60 - secondsLeft;
      setIsRunning(false);
    } else {
      setIsRunning(true);
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    startRef.current = null;
    pauseOffset.current = 0;
    setSecondsLeft(durations[mode] * 60);
    setProgress(1);
  };

  const switchMode = (m) => {
    setMode(m);
    setIsRunning(false);
    startRef.current = null;
    pauseOffset.current = 0;
    setSecondsLeft(durations[m] * 60);
    setProgress(1);
  };

  /* ================= COMPLETE ================= */

  const handleComplete = () => {
    setIsRunning(false);
    startRef.current = null;
    pauseOffset.current = 0;

    if (mode === "focus") {
      logSession();
      switchMode("short");
    } else {
      switchMode("focus");
    }
  };

  /* ================= HISTORY ================= */

  const logSession = () => {
    const today = new Date().toISOString().split("T")[0];

    const updated = {
      ...history,
      [today]: (history[today] || 0) + durations.focus,
    };

    setHistory(updated);
    localStorage.setItem("pomodoro-history", JSON.stringify(updated));
  };

  /* ================= UTIL ================= */

  const formatTime = () => {
    const m = Math.floor(secondsLeft / 60);
    const s = Math.floor(secondsLeft % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  /* ================= CALENDAR ================= */

  const generateCalendar = () => {
    const days = [];
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);

      const key = d.toISOString().split("T")[0];
      const val = history[key] || 0;

      const intensity = Math.min(val / 120, 1);

      days.push(
        <div
          key={key}
          className="day"
          style={{
            background: `rgba(242,222,152,${intensity})`,
          }}
        />,
      );
    }

    return days;
  };

  /* ================= UI ================= */

  return (
    <div className="pomodoro-wrapper">
      <div className="pomodoro-card">
        <h2>Pomodoro Timer</h2>

        {/* MODE */}
        <div className="mode-switch">
          <button onClick={() => switchMode("focus")}>Focus</button>
          <button onClick={() => switchMode("short")}>Short</button>
          <button onClick={() => switchMode("long")}>Long</button>
        </div>

        {/* TIMER */}
        <div className="timer-circle" onClick={toggleTimer}>
          <div
            className="pie"
            style={{
              background: `conic-gradient(
                var(--accent) ${(1 - progress) * 360}deg,
                rgba(0,0,0,0.08) 0deg
              )`,
            }}
          />

          <div className="inner-circle">
            <span>{formatTime()}</span>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="controls">
          <button onClick={toggleTimer}>{isRunning ? "Pause" : "Start"}</button>
          <button onClick={resetTimer}>Reset</button>
        </div>

        {/* SETTINGS */}
        <div className="settings">
          <input
            type="number"
            value={durations.focus}
            onChange={(e) =>
              setDurations({
                ...durations,
                focus: Number(e.target.value),
              })
            }
          />
          <input
            type="number"
            value={durations.short}
            onChange={(e) =>
              setDurations({
                ...durations,
                short: Number(e.target.value),
              })
            }
          />
          <input
            type="number"
            value={durations.long}
            onChange={(e) =>
              setDurations({
                ...durations,
                long: Number(e.target.value),
              })
            }
          />
        </div>

        {/* CALENDAR */}
        <div className="calendar">{generateCalendar()}</div>
      </div>
    </div>
  );
};

export default Pomodoro;
