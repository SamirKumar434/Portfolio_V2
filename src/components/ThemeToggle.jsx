import { Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "../lib/utilis";

export const ThemeToggle = ({ isNavbar = false }) => {
  // Since we changed the CSS root to be dark, 
  // we initialize isDarkMode to true by default.
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    
    // If a user specifically saved "light", apply the light class.
    // Otherwise, stay in the default dark state.
    if (savedTheme === "light") {
      setIsDarkMode(false);
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark"); // Clean up old dark class if present
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.remove("light");
    }
  }, []);

  const toggleTheme = () => {
    const nextModeIsDark = !isDarkMode;
    setIsDarkMode(nextModeIsDark);

    if (nextModeIsDark) {
      // Switch to Dark: Remove the .light class to let :root take over
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      // Switch to Light: Add the .light class defined in your index.css
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "p-2 rounded-full transition-colors duration-300 hover:bg-foreground/10",
        // Only apply fixed positioning if NOT inside the navbar
        !isNavbar && "fixed top-5 right-5 z-50 bg-background/50 backdrop-blur-sm border border-border"
      )}
      aria-label="Toggle Theme"
    >
      {isDarkMode ? (
        <Sun className="h-5 w-5 text-yellow-300" />
      ) : (
        <Moon className="h-5 w-5 text-primary" />
      )}
    </button>
  );
};