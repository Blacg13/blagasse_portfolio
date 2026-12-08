import style from './Tabs.module.css';
import { useState } from 'react';
import { useSpring, animated } from '@react-spring/web';
import tech from "./tech.js"

const Tab = ({
    tabId,
    topic,
    title,
    techUsed,
    img,
    content,
    githubLink,
    liveLink,
  }) => {
    const [isActive, setActive] = useState(false);
    const contentId = `${tabId}_content`.replace(/\s+/g, '-');
    const handleClick = () => {
      setActive(!isActive);
    };
    // The title works like a button: Enter or Space opens and closes the tab.
    const handleKeyDown = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleClick();
      }
    };
    // Local files live in public/: prefix them with the base URL (GitHub Pages serves the site in a sub-folder).
    const asset = (path) =>
      /^https?:/.test(path) ? path : `${import.meta.env.BASE_URL}${path}`;
    // animations ----------------------------------
    const spin = useSpring({
      transform: `rotateY(${isActive ? 180 : 0}deg)`,
      config: { mass: 3, tension: 130, friction: 30 },
    });
    const fade = useSpring({
      opacity: isActive ? 1 : 0,
      display: isActive ? 'block' : 'none',
      transform: `translateY(${isActive ? 0 : 20}px)`,
      config: { mass: 5, tension: 150, friction: 50 },
      delay: isActive ? 200 : 0,
    });
    //------------------------------------------------    
    return (
      <section 
      id={`${tabId}_${topic}`.replace(/\s+/g, '-')}
      className={style[`${topic}-clicked`]}
      >
        <animated.div
          className={style['tab-spin-title']}
          style={spin}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          role='button'
          tabIndex={0}
          aria-expanded={isActive}
          aria-controls={contentId}
        >
          <div className={style['flip-card-container']}>
            <div
              className={
                isActive ? style['flip-card-recto'] : style['flip-card-verso']
              }
            >
              <h3>{title}</h3>
            </div>
          </div>
        </animated.div>
        <animated.div id={contentId} className={style['tab-content']} style={fade}>
          {img ? (
            <img
              src={asset(`images/${img}`)}
              alt={`Screenshot of ${title}`}
              loading='lazy'
            />
          ) : null}
          {techUsed ? (
            <ul className={style['tab-tech']} aria-label='Technologies'>
              {techUsed.map((techItem) => {
                const techInfo = tech.find((t) => t.title === techItem);
                return (
                  <li
                    key={techItem}
                    className={techItem === 'Claude' ? style['tech-claude'] : undefined}
                    title={techInfo?.tooltip}
                  >
                    {techInfo ? <img src={asset(techInfo.img)} alt='' /> : null}
                    <span>{techItem}</span>
                  </li>
                );
              })}
            </ul>
          ) : null}
          {content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className={style['tab-links']}>
            {githubLink ? <a href={githubLink} target='_blank' rel='noopener noreferrer'>
              See the code on github
            </a> : null }
            {liveLink ? <a href={liveLink} target='_blank' rel='noopener noreferrer'>
              See the hosted site
            </a> : null}
          </div>
        </animated.div>
      </section>
    );
  };
  export default Tab;