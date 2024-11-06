import React, { useState, useEffect } from 'react';
import './TrackingBadgesMeters.css';

const TrackingPurpleCowBadges = ({pc}) => {
  const [streakCount, setStreakCount] = useState(0); // Set the initial streak count

  console.log("purple cow in mPerks: ", pc);
  useEffect(() =>
  {
    setStreakCount(Math.min(pc, 5));
  }, [pc]);
  // // Function to increase streak for demonstration purposes
  // const incrementStreak = () => {
  //   setStreakCount((prevCount) => Math.min(prevCount + 1, 5)); // Limit to max 5 segments
  // };

  return (
    <div className="badges-streak-container">
      <p>Purple Cow</p>
      <div className="badges-streak-meter">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className={`purple-badges-streak-segment ${index < streakCount ? 'filled' : ''}`}
          ></div>
        ))}
      </div>
      <div className="badges-streak-label">{streakCount} of 5 products</div>
    </div>
  );
};

export default TrackingPurpleCowBadges;
