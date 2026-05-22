// AnimatedCounter — Scroll-triggered count-up
import { useState, useEffect, useRef } from 'react';
import './AnimatedCounter.css';

const AnimatedCounter = ({ target, suffix = '', prefix = '', duration = 2000, label }) => {
  const [count, setCount]       = useState(0);
  const [started, setStarted]   = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting && !started) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let t0 = null;
    const tick = (ts) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [started, target, duration]);

  return (
    <div className="ac" ref={ref} id={`counter-${label?.replace(/\s+/g, '-').toLowerCase()}`}>
      <div className="ac-value">
        {prefix}<span className="ac-num">{count.toLocaleString()}</span>{suffix}
      </div>
      {label && <p className="ac-label">{label}</p>}
    </div>
  );
};

export default AnimatedCounter;
