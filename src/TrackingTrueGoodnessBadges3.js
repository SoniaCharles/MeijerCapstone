import React, { useState } from 'react';
import './TrackingBadgesMeters.css';

const TrackingTrueGoodnessBadges3 = () => {
  const [streakCount, setStreakCount] = useState(3); // Set the initial streak count

  // Function to increase streak for demonstration purposes
  const incrementStreak = () => {
    setStreakCount((prevCount) => Math.min(prevCount + 1, 15)); // Limit to max 5 segments
  };

  return (
    <div className="badges-streak-container">
      <p>True Goodness</p>
      <div className="badges-streak-meter">
        {[...Array(15)].map((_, index) => (
          <div
            key={index}
            className={`goodness-badges-streak-segment ${index < streakCount ? 'filled' : ''}`}
          ></div>
        ))}
      </div>
      <div className="badges-streak-label">{streakCount} of 15 products</div>
    </div>
  );
};

export default TrackingTrueGoodnessBadges3;
