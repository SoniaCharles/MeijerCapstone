import React, { useState } from 'react';
import './TrackingBadgesMeters.css';

const TrackingPurpleCowBadges = () => {
  const [streakCount, setStreakCount] = useState(3); // Set the initial streak count

  // Function to increase streak for demonstration purposes
  const incrementStreak = () => {
    setStreakCount((prevCount) => Math.min(prevCount + 1, 5)); // Limit to max 5 segments
  };

  return (
    <div className="badges-streak-container">
      <div className="badges-streak-meter">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className={`badges-streak-segment ${index < streakCount ? 'filled' : ''}`}
          ></div>
        ))}
      </div>
      <div className="badges-streak-label">{streakCount} Day Streak</div>
      <button className="badges-increment-button" onClick={incrementStreak}>Increment Streak</button>
    </div>
  );
};

export default TrackingPurpleCowBadges;
