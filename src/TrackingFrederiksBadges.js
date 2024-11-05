import React, { useEffect, useState } from 'react';
import './TrackingBadgesMeters.css';

const TrackingFrederiksBadges = ({fd}) => {
  const [streakCount, setStreakCount] = useState(0); // Set the initial streak count

  // Function to increase streak for demonstration purposes
  useEffect(() =>
  {
    setStreakCount(Math.min(fd, 5));
  }, [fd]);
  // const incrementStreak = () => {
  //   setStreakCount((prevCount) => Math.min(prevCount + 1, 5)); // Limit to max 5 segments
  // };

  return (
    <div className="badges-streak-container">
      <p>Frederiks</p>
      <div className="badges-streak-meter">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className={`frederiks-badges-streak-segment ${index < streakCount ? 'filled' : ''}`}
          ></div>
        ))}
      </div>
      <div className="badges-streak-label">{streakCount} of 5 products</div>
    </div>
  );
};

export default TrackingFrederiksBadges;
