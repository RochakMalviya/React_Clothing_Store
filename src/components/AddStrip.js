import React, { useState, useEffect } from "react";

const AdCarousel = () => {
  const adTexts = [
    "VASTRANI special offer: Get 10% off on shopping above Rs.2000",
    "End of Season Sale: Huge Discounts Available!",
    "Free Shipping across INDIA on all orders!",
    "Limited Time Offer: Shop Now to Avail Exclusive Deals!",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === adTexts.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // Change text every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [adTexts.length]);

  return (
    <div
      className="ad-carousel-container bg-black text-white d-flex align-items-center justify-content-center"
      style={{
        height: "30px",
        overflow: "hidden",
        fontSize: "0.9rem",
      }}
    >
      <div
        className="ad-text"
        key={currentIndex} // Ensure animation resets when index changes
      >
        {adTexts[currentIndex]}
      </div>
    </div>
  );
};

export default AdCarousel;
