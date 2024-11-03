import React, { useEffect, useState } from 'react';
import './StreakMeter.css';

function DonationMeter  ({donation}) {
  const [streakCount, setStreakCount] = useState(0); // Set the initial streak count (example with 26)

  useEffect(() => 
  {
    console.log("donation value in the donation meter: ", donation);
  }, []);

  // Function to increase streak for demonstration purposes
  useEffect(() => {
    setStreakCount(Math.min(Math.floor(donation / 10), 52)); // Limit to max 52 segments

  }, [donation]);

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
      <div className="streak-label">${donation} Donated</div>
      {/* <button className="increment-button" onClick={incrementStreak}>Increment Streak</button> */}
    </div>
  );
};

export default DonationMeter;
