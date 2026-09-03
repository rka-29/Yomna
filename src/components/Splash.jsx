import { useEffect, useRef, useState } from 'react';
import { splashAlreadyPlayed, markSplashPlayed } from '../splashState';

export default function Splash() {
  const skip = useRef(splashAlreadyPlayed()).current;
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (skip) return undefined;
    markSplashPlayed();

    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => {
      setHidden(true);
      document.body.style.overflow = '';
    }, 2600);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [skip]);

  if (skip) return null;

  return (
    <div className={`splash${hidden ? ' is-hidden' : ''}`}>
      <div className="splash-inner">
        <img src="/assets/images/yomna-logo.svg" alt="Yomna" className="splash-logo" />
      </div>
    </div>
  );
}
