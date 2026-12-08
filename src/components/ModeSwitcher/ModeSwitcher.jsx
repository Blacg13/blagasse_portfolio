import style from './ModeSwitcher.module.css';
import { useState } from 'react';
import { useSpring, animated } from '@react-spring/web';

// The saved theme is applied in index.html before React starts (no flash of the wrong theme).
// This button only switches it and remembers the choice in localStorage.
const ModeSwitcher = () => {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'dark'
  );
  const handleClick = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    try {
      localStorage.setItem('theme', newTheme);
    } catch {
      // Storage can be blocked (private mode): the theme still switches for this visit.
    }
    setTheme(newTheme);
  };
  // animations ----------------------------------
  const transition = useSpring({
    transform: `translateX(${theme === 'dark' ? 0.05 : 1.6}em)`,
    config: { mass: 1, tension: 130, friction: 30 },
  });
  //------------------------------------------------
  return (
    <button
      type='button'
      className={theme === 'dark' ? style['mode-dark'] : style['mode-light']}
      onClick={handleClick}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <animated.div style={transition}></animated.div>
    </button>
  );
};
export default ModeSwitcher;
