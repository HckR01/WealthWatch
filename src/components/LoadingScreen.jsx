import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ onLoadingComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Show splash screen for 2.5 seconds to let animations finish playing
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        if(onLoadingComplete) onLoadingComplete();
      }, 500); // Wait for fade out animation if any
    }, 2500);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  if (!isVisible) return null;

  return (
    <div className="loading-screen-wrapper">
      <div className="loader-container">
        <div className="brand">
          <span className="z">z</span>
          <span className="o">o</span>
          <span className="r">r</span>
          <span class="v">v</span>
          <span className="y">y</span>
          <span className="n">n</span>
          <span className="Pay">Pay</span>
        </div>
        <div className="spinner"></div>
      </div>
    </div>
  );
};

export default LoadingScreen;
