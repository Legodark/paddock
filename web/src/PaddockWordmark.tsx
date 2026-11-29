import { useCallback, useEffect, useRef, useState } from 'react';
import deloreanImage from './assets/delorean.webp?no-inline';
import Icon from './Icon';

// The time-count animation advances through these eight transitions.
const speeds = ['00', '12', '24', '36', '48', '60', '72', '84', '88'];
const replayInterval = 20_000;

export default function PaddockWordmark() {
  const [trip, setTrip] = useState(0);
  const [paused, setPaused] = useState(false);
  const landed = useRef(false);

  const replay = useCallback(() => {
    if (paused || !landed.current) return;
    landed.current = false;
    setTrip(current => current + 1);
  }, [paused]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) replay();
    }, replayInterval);
    return () => window.clearInterval(timer);
  }, [paused, replay, trip]);

  const motionLabel = paused ? 'Reanudar animación del logo' : 'Pausar animación del logo';

  return <div className="brand-header">
    <a className="wordmark" href="#inicio" aria-label="Paddock, inicio" onMouseEnter={replay} onFocus={replay} onClick={replay}>
      <span key={trip} className="brand-lockup" data-paused={paused ? '' : undefined} aria-hidden="true">
        <span className="brand-name">PADDOCK<span className="brand-trail"><span className="brand-bolt" /></span></span>
        <span className="brand-car">
          <span className="brand-speedometer">
            <span className="brand-speed-window"><span className="brand-speed-values">
              {speeds.map(speed => <span key={speed}>{speed}</span>)}
            </span></span>
            <span className="brand-speed-unit">MPH</span>
          </span>
          <span className="brand-vehicle" onAnimationEnd={event => {
            if (event.animationName === 'time-jump') landed.current = true;
          }}>
            <img src={deloreanImage} width="180" height="61" alt="" />
            <span className="brand-charge" />
          </span>
        </span>
      </span>
    </a>
    <button className="brand-motion" type="button" aria-label={motionLabel} title={motionLabel} onClick={() => {
      landed.current = false;
      setPaused(current => !current);
    }}><Icon name={paused ? 'play' : 'pause'} /></button>
  </div>;
}
