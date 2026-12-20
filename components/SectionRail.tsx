'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, useRef, useState} from 'react';

const sections = ['Intro', 'Work', 'More', 'Awards', 'About', 'Contact'];

export function Header() {
  const path = usePathname();
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      const remaining = document.documentElement.scrollHeight - innerHeight - scrollY;
      let index = path === '/' ? 0 : 1;
      if (remaining <= 2) index = sections.length - 1;
      else if (path === '/') {
        sections.slice(1, -1).forEach((label, i) => {
          const node = document.getElementById(label.toLowerCase());
          if (node && node.getBoundingClientRect().top <= innerHeight * .4) index = i + 1;
        });
      }
      setCurrent(index);
    };
    update();
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [path]);

  return (
    <nav className="rail" aria-label="Page sections" onKeyDown={event => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button ref={toggle} aria-expanded={open} aria-controls="section-links"
        onClick={() => setOpen(!open)}>
        {open ? 'Close ×' : sections[current] + ' ☰'}
      </button>
      <div id="section-links" onClick={() => setOpen(false)}>
        <span aria-hidden="true" className="cursor-line" style={{transform: `translateY(${current * 100}%)`}}/>
        {sections.map((label, i) => (
          <Link key={label} href={`/#${label.toLowerCase()}`} aria-current={current === i ? 'location' : undefined}>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
