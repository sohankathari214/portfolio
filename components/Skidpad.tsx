'use client';

import Link from 'next/link';
import {useEffect, useRef} from 'react';

const route = 'M260 150a108 108 0 1 0 216 0a108 108 0 1 0 -216 0a108 108 0 1 1 -216 0a108 108 0 1 1 216 0';

export function Skidpad() {
  const figure = useRef<HTMLElement>(null);
  const lap = useRef<SVGAnimateMotionElement>(null);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      if (motion.matches) lap.current?.endElement();
      else lap.current?.beginElement();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        update();
        observer.disconnect();
      }
    }, {threshold: .5});
    if (figure.current) observer.observe(figure.current);
    motion.addEventListener('change', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', update);
    };
  }, []);

  return (
    <figure ref={figure} className="skidpad">
      <svg viewBox="0 0 520 300" role="img" aria-label="Illustration of a driverless car following two circular turns with a smooth transition at the center">
        <defs>
          <pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r=".85" fill="#756750"/>
          </pattern>
        </defs>
        <rect width="520" height="300" fill="url(#dots)" opacity=".55"/>
        <path d="M0 150H520M260 0V300" stroke="#827660" strokeDasharray="3 6"/>
        <path d={route} fill="none" stroke="#332d24" strokeWidth="34"/>
        {[152,368].map((x,i) => (
          <g key={x} transform={`translate(${x} 150)`}>
            <circle r="91" fill="none" stroke="#bea480" strokeWidth="5" strokeLinecap="round" strokeDasharray="0 28.59"/>
            <circle r="125" fill="none" stroke="#e6a452" strokeWidth="5" strokeLinecap="round" strokeDasharray="0 28.05" transform={`rotate(${i ? 216 : 36})`} pathLength="785.4" strokeDashoffset="0" style={{strokeDasharray:'0 28.05 '.repeat(20)+'0 300'}}/>
            <path d="M-10 0H10M0 -10V10" stroke="#b7a88f"/>
            <path d={i ? 'M-6 102L0 108L-6 114':'M6 102L0 108L6 114'} fill="none" stroke="#ffca78" strokeWidth="2"/>
          </g>
        ))}
        <path d={route} fill="none" stroke="#ffbc62" strokeWidth="2"/>
        <g transform="translate(260 150)">
          <g>
            <animateMotion ref={lap} begin="indefinite" dur="4.6s" rotate="auto" path={route.replace('M260 150','M0 0')}/>
            <circle r="17" fill="#ffbf64" opacity=".2"/>
            <circle r="8" fill="#fff2cf" stroke="#f69730" strokeWidth="3"/>
          </g>
        </g>
      </svg>
      <figcaption>
        <Link href="/work/cmr-driverless">CMU Racing · Skidpad path ↗</Link>
        <button onClick={() => lap.current?.beginElement()}>↻ Replay lap</button>
      </figcaption>
    </figure>
  );
}
