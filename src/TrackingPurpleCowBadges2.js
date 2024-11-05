import React, { useState, useEffect } from 'react';
import './TrackingBadgesMeters.css';

const TrackingPurpleCowBadges2 = ({pc}) => {
  const [streakCount, setStreakCount] = useState(0); // Set the initial streak count
  console.log("purple cow in mPerks tier 2: ", pc);
  useEffect(() =>
  {
    setStreakCount(Math.min(pc, 10));
  }, [pc]);
  // // Function to increase streak for demonstration purposes
  // const incrementStreak = () => {
  //   setStreakCount((prevCount) => Math.min(prevCount + 1, 10)); // Limit to max 5 segments
  // };

  return (
    <div className="badges-streak-container">
      <p>Purple Cow</p>
      <div className="badges-streak-meter">
        {[...Array(10)].map((_, index) => (
          <div
            key={index}
            className={`purple-badges-streak-segment ${index < streakCount ? 'filled' : ''}`}
          ></div>
        ))}
      </div>
      <div className="badges-streak-label">{streakCount} of 10 products</div>
    </div>
  );
};

export default TrackingPurpleCowBadges2;
