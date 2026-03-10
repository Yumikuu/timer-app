import { useState } from "react";
import { Timer } from "./Timer";

export const Timers = () => {
  const [newTime, setNewTime] = useState("");
  const [timers, setTimers] = useState([
    { id: 1, initTime: 100, isPlay: true },
    { id: 2, initTime: 50, isPlay: false },
    { id: 3, initTime: 25, isPlay: true },
    { id: 4, initTime: 5, isPlay: false },
  ]);

  const handleAddTimer = () => {
    const parsedTime = Number(newTime);

    if (!parsedTime || parsedTime <= 0) {
      alert("Please enter a valid number greater than 0");
      return;
    }

    const newTimer = {
      id: Date.now(),
      initTime: parsedTime,
      isPlay: false,
    };

    setTimers((prev) => [...prev, newTimer]);
    setNewTime("");
  };

  const handleDeleteTimer = (id) => {
    setTimers((prev) => prev.filter((timer) => timer.id !== id));
  };

  // Soft pink and pastel green color palette
  const colors = {
    softPink: '#FFD1DC',    // light pink
    pastelGreen: '#B0E9CA',  // mint green
    white: '#FFFFFF',
    darkText: '#4A4A4A',
  };

  return (
    <div style={{ 
      padding: '2rem', 
      backgroundColor: colors.softPink, 
      minHeight: '100vh' 
    }}>
      <h1 style={{ 
        textAlign: "center", 
        color: colors.darkText,
        marginTop: 0,
        marginBottom: '1.5rem'
      }}>
        My Timers
      </h1>

      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          justifyContent: "center",
          marginBottom: "2rem",
        }}
      >
        <input
          type="number"
          placeholder="Add time in seconds"
          value={newTime}
          onChange={(e) => setNewTime(e.target.value)}
          style={{
            padding: "0.5rem 1rem",
            width: "180px",
            border: `2px solid ${colors.pastelGreen}`,
            borderRadius: '8px',
            fontSize: '1rem',
            outline: 'none',
          }}
        />
        <button 
          onClick={handleAddTimer}
          style={{
            padding: "0.5rem 1.5rem",
            backgroundColor: colors.pastelGreen,
            border: 'none',
            borderRadius: '8px',
            color: colors.darkText,
            fontWeight: 'bold',
            fontSize: '1rem',
            cursor: 'pointer',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={(e) => e.target.style.opacity = 0.8}
          onMouseLeave={(e) => e.target.style.opacity = 1}
        >
          Add Timer
        </button>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          padding: "1rem",
          justifyContent: "center",
        }}
      >
        {timers.map((timer) => (
          <Timer
            key={timer.id}
            id={timer.id}
            initTime={timer.initTime}
            isPlay={timer.isPlay}
            onDelete={handleDeleteTimer}
            // Pass colors as props if Timer accepts them, or rely on CSS classes
          />
        ))}
      </div>
    </div>
  );
};