import React, { useState, useEffect } from 'react';
import './TrackingBadgesMeters.css';

const TrackingTrueGoodnessBadges = ({tg}) => {
  const [streakCount, setStreakCount] = useState(0); // Set the initial streak count

  useEffect(() =>
  {
    setStreakCount(Math.min(tg, 5));
  }, [tg]);
  // // Function to increase streak for demonstration purposes
  // const incrementStreak = () => {
  //   setStreakCount((prevCount) => Math.min(prevCount + 1, 5)); // Limit to max 5 segments
  // };

  return (
    <div className="badges-streak-container">
      <p>True Goodness</p>
      <div className="badges-streak-meter">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className={`goodness-badges-streak-segment ${index < streakCount ? 'filled' : ''}`}
          ></div>
        ))}
      </div>
      <div className="badges-streak-label">{streakCount} of 5 products</div>
    </div>
  );
};

export default TrackingTrueGoodnessBadges;
