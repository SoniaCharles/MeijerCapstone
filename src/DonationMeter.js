import React, { useEffect, useState } from 'react';
import './DonationMeter.css';

function DonationMeter  ({donation}) {
  const [streakCount, setStreakCount] = useState(0); 
  
  useEffect(() => 
  {
    console.log("donation value in the donation meter: ", donation);
  }, []);

  // Function to increase streak for demonstration purposes
  useEffect(() => {
    setStreakCount(Math.min(Math.floor(donation / 10), 52)); // Limit to max 52 segments

  }, [donation]);

  return (
    <div className="donation-container">
      <div className="donation-meter">
        {[...Array(52)].map((_, index) => (
          <div
            key={index}
            className={`donation-segment ${index < streakCount ? 'filled' : ''}`}
          ></div>
        ))}
      </div>
      <div className="donation-label">${donation} donated</div>
      {/* <button className="increment-button" onClick={incrementStreak}>Increment Streak</button> */}
    </div>
  );
};

export default DonationMeter;
