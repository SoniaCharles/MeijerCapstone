import React, { useState, useEffect } from 'react';
import './TrackingBadgesMeters.css';

const TrackingFrederiksBadges2 = ({fd}) => {
  const [streakCount, setStreakCount] = useState(0); // Set the initial streak count

  useEffect(() =>
  {
    setStreakCount(Math.min(fd, 10));
  }, [fd]);
  // // Function to increase streak for demonstration purposes
  // const incrementStreak = () => {
  //   setStreakCount((prevCount) => Math.min(prevCount + 1, 10)); // Limit to max 5 segments
  // };

  return (
    <div className="badges-streak-container">
      <p>Frederiks</p>
      <div className="badges-streak-meter">
        {[...Array(10)].map((_, index) => (
          <div
            key={index}
            className={`frederiks-badges-streak-segment ${index < streakCount ? 'filled' : ''}`}
          ></div>
        ))}
      </div>
      <div className="badges-streak-label">{streakCount} of 10 products</div>
    </div>
  );
};

export default TrackingFrederiksBadges2;
