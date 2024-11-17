import React, { useEffect, useState } from 'react';
import './DonationMeter.css';

function DonationMeter({ donation }) {
  const [segmentCount, setSegmentCount] = useState(0);
  const [maxSegments, setMaxSegments] = useState(50); // Initial maximum visible segments
  const [showMoneyBag, setShowMoneyBag] = useState(false);

  // Update segment count based on the donation value
  useEffect(() => {
    const newSegmentCount = Math.floor(donation / 10);
    setSegmentCount(newSegmentCount);
    setShowMoneyBag(false);

    // Trigger money bag animation
    setTimeout(() => {
      setShowMoneyBag(true);
    }, 200); // Delay to trigger the animation
  }, [donation]);

  // Update the max number of visible segments based on segment count
  useEffect(() => {
    if (segmentCount > maxSegments) {
      setMaxSegments(maxSegments + 50); // Increase visible segments by 50 when the current count exceeds the max
    }
  }, [segmentCount, maxSegments]);

  return (
    <div className="donation-container">
      <div
        className="donation-meter"
        style={{ '--segment-count': maxSegments }}
      >
        {[...Array(segmentCount)].map((_, index) => (
          <div
            key={index}
            className={`donation-segment ${index < segmentCount ? 'filled' : ''}`}
          ></div>
        ))}
        {showMoneyBag && (
          <div className="money-bag">💰</div>
        )}
      </div>
      <div className="donation-label">${donation} donated</div>
    </div>
  );
}

export default DonationMeter;
