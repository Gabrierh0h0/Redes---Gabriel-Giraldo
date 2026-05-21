import { useState, useEffect, useCallback } from 'react';
import './index.css';

import Slide01Title from './slides/Slide01Title';
import Slide02Intro from './slides/Slide02Intro';
import Slide03Objectives from './slides/Slide03Objectives';
import Slide04BitsBytes from './slides/Slide04BitsBytes';
import Slide05IPv4Structure from './slides/Slide05IPv4Structure';
import Slide06IPv4Classes from './slides/Slide06IPv4Classes';
import Slide07Subnetting from './slides/Slide07Subnetting';
import Slide08StaticDynamic from './slides/Slide08StaticDynamic';
import Slide09IPv6Structure from './slides/Slide09IPv6Structure';
import Slide10IPv6Abbreviation from './slides/Slide10IPv6Abbreviation';
import Slide11IPv6Types from './slides/Slide11IPv6Types';
import Slide12Comparison from './slides/Slide12Comparison';
import Slide13AddressCapacity from './slides/Slide13AddressCapacity';
import Slide14Headers from './slides/Slide14Headers';
import Slide15Conclusion from './slides/Slide15Conclusion';
import Slide16References from './slides/Slide16References';

const slides = [
  Slide01Title, Slide02Intro, Slide03Objectives, Slide04BitsBytes,
  Slide05IPv4Structure, Slide06IPv4Classes, Slide07Subnetting,
  Slide08StaticDynamic, Slide09IPv6Structure, Slide10IPv6Abbreviation,
  Slide11IPv6Types, Slide12Comparison, Slide13AddressCapacity,
  Slide14Headers, Slide15Conclusion, Slide16References,
];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState('next');
  const total = slides.length;

  const goTo = useCallback((idx) => {
    if (idx < 0 || idx >= total || idx === current) return;
    setDirection(idx > current ? 'next' : 'prev');
    setCurrent(idx);
  }, [current, total]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [next, prev]);

  return (
    <div className="presentation">
      {/* Background orbs */}
      <div className="bg-particles">
        <div className="orb" />
        <div className="orb" />
        <div className="orb" />
      </div>

      {/* Progress bar */}
      <div className="progress-bar" style={{ width: `${((current + 1) / total) * 100}%` }} />

      {/* Slide number */}
      <div className="slide-number">{String(current + 1).padStart(2, '0')} / {total}</div>

      {/* Slides */}
      {slides.map((SlideComponent, i) => (
        <div
          key={i}
          className={`slide ${i === current ? 'active' : i < current ? 'exit' : ''}`}
        >
          <SlideComponent />
        </div>
      ))}

      {/* Navigation */}
      <nav className="nav-controls">
        <button className="nav-btn" onClick={prev} disabled={current === 0}>◀</button>
        <span className="nav-counter">{current + 1} / {total}</span>
        <button className="nav-btn" onClick={next} disabled={current === total - 1}>▶</button>
      </nav>
    </div>
  );
}
