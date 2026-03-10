import { useState, useEffect } from "react";

export const Timer = ({ id, initTime, isPlay = false, onDelete }) => {
  const [time, setTime] = useState(initTime);
  const [isRunning, setIsRunning] = useState(isPlay);

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleStartPause = () => {
    if (time === 0) return; // do not start if already finished
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setTime(initTime);
    setIsRunning(false);
  };

  useEffect(() => {
    if (!isRunning || time === 0) return;

    const interval = setInterval(() => {
      setTime((prevValue) => {
        if (prevValue <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          return 0;
        }
        return prevValue - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [isRunning, time]);

  let status = "Paused";
  if (time === 0) {
    status = "Finished";
  } else if (isRunning) {
    status = "Playing";
  }

  // Soft pink and pastel green palette
  const colors = {
    softPink: '#FFD1DC',
    pastelGreen: '#B0E9CA',
    white: '#FFFFFF',
    darkText: '#4A4A4A',
  };

  return (
    <div
      style={{
        backgroundColor: colors.white,
        padding: "1rem",
        textAlign: "center",
        width: "12rem",
        borderRadius: "12px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        border: `2px solid ${colors.pastelGreen}`,
      }}
    >
      <h3 style={{ margin: "0 0 0.5rem", color: colors.darkText }}>Timer</h3>
      <h1 style={{ margin: "0.5rem 0", color: colors.darkText }}>{time}</h1>
      <p style={{ margin: "0.5rem 0", color: colors.darkText }}>
        <strong>Status:</strong> {status}
      </p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
        }}
      >
        <button
          onClick={handleStartPause}
          style={{
            padding: "0.4rem",
            backgroundColor: colors.pastelGreen,
            border: "none",
            borderRadius: "6px",
            color: colors.darkText,
            fontWeight: "bold",
            cursor: "pointer",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.opacity = 0.8)}
          onMouseLeave={(e) => (e.target.style.opacity = 1)}
        >
          {isRunning ? "Pause" : "Start"}
        </button>

        <button
          onClick={handleStop}
          style={{
            padding: "0.4rem",
            backgroundColor: colors.pastelGreen,
            border: "none",
            borderRadius: "6px",
            color: colors.darkText,
            fontWeight: "bold",
            cursor: "pointer",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.opacity = 0.8)}
          onMouseLeave={(e) => (e.target.style.opacity = 1)}
        >
          Stop
        </button>

        <button
          onClick={handleReset}
          style={{
            padding: "0.4rem",
            backgroundColor: colors.pastelGreen,
            border: "none",
            borderRadius: "6px",
            color: colors.darkText,
            fontWeight: "bold",
            cursor: "pointer",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.opacity = 0.8)}
          onMouseLeave={(e) => (e.target.style.opacity = 1)}
        >
          Reset
        </button>

        <button
          onClick={() => onDelete(id)}
          style={{
            padding: "0.4rem",
            backgroundColor: colors.softPink,
            border: "none",
            borderRadius: "6px",
            color: colors.darkText,
            fontWeight: "bold",
            cursor: "pointer",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.opacity = 0.8)}
          onMouseLeave={(e) => (e.target.style.opacity = 1)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};