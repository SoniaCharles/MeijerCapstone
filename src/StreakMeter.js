import React, { useState } from 'react';
import './StreakMeter.css';

const StreakMeter = () => {
  const [streakCount, setStreakCount] = useState(0); // Set the initial streak count (example with 26)

  // Function to increase streak for demonstration purposes
  const incrementStreak = () => {
    setStreakCount((prevCount) => Math.min(prevCount + 1, 52)); // Limit to max 52 segments
  };

  return (
    <div className="streak-container">
      <div className="streak-meter">
        {[...Array(52)].map((_, index) => (
          <div
            key={index}
            className={`streak-segment ${index < streakCount ? 'filled' : ''}`}
          ></div>
        ))}
      </div>
      <div className="streak-label">{streakCount} trips to Meijer</div>
      {/* <button className="increment-button" onClick={incrementStreak}>Increment Streak</button> */}
    </div>
  );
};


export default StreakMeter;
