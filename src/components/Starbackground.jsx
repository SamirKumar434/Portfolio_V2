import { useEffect, useState, useCallback } from "react";

export const StarBackground = () => {
  const [stars, setStars] = useState([]);
  const [meteors, setMeteors] = useState([]);

  // Memoize generation functions to prevent unnecessary re-renders
  const generateStars = useCallback(() => {
    const numberOfStars = Math.floor((window.innerWidth * window.innerHeight) / 10000);
    const newStars = [];
    for (let i = 0; i < numberOfStars; i++) {
      newStars.push({
        id: i,
        size: Math.random() * 2 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.5 + 0.3,
        duration: Math.random() * 3 + 2,
      });
    }
    setStars(newStars);
  }, []);

  const generateMeteors = useCallback(() => {
    const numberOfMeteors = 6;
    const newMeteors = [];
    for (let i = 0; i < numberOfMeteors; i++) {
      newMeteors.push({
        id: Date.now() + i, // Use timestamp for unique keys on refresh
        size: Math.random() * 1 + 1,
        x: Math.random() * 100,
        y: Math.random() * 40,
        delay: Math.random() * 10,
        duration: Math.random() * 2 + 2,
      });
    }
    setMeteors(newMeteors);
  }, []);

  useEffect(() => {
    generateStars();
    generateMeteors();

    // Loop meteors: Every 10 seconds, refresh the meteor states
    // so the "shooting star" effect continues indefinitely.
    const meteorInterval = setInterval(generateMeteors, 10000);

    window.addEventListener("resize", generateStars);
    return () => {
      window.removeEventListener("resize", generateStars);
      clearInterval(meteorInterval);
    };
  }, [generateStars, generateMeteors]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-background transition-colors duration-300">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star absolute rounded-full bg-white animate-pulse"
          style={{
            width: star.size + "px",
            height: star.size + "px",
            left: star.x + "%",
            top: star.y + "%",
            opacity: star.opacity,
            animationDuration: star.duration + "s",
          }}
        />
      ))}

      {meteors.map((meteor) => (
        <div
          key={meteor.id}
          className="meteor absolute opacity-0 animate-meteor" // Initial opacity 0 fixes the "frozen" look
          style={{
            left: meteor.x + "%",
            top: meteor.y + "%",
            animationDelay: meteor.delay + "s",
            animationDuration: meteor.duration + "s",
          }}
        />
      ))}
    </div>
  );
};