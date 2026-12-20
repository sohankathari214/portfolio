'use client';

import Image from 'next/image';
import {useState} from 'react';
import type {DemoStill} from '@/lib/demo-stills';

type ProjectDemoProps = {
  loomId: string;
  name: string;
  poster?: DemoStill;
};

export function ProjectDemo({loomId, name, poster}: ProjectDemoProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="demo-player">
      {loaded ? (
        <iframe
          ref={frame => frame?.focus()}
          src={`https://www.loom.com/embed/${loomId}`}
          title={`${name} demo`}
          allowFullScreen
        />
      ) : (
        <div className="demo-poster">
          {poster && (
            <Image
              {...poster}
              alt={poster.alt}
              sizes="(max-width: 780px) 94vw, 900px"
            />
          )}
          <button type="button" className="button" onClick={() => setLoaded(true)}>
            Load {name} video
          </button>
        </div>
      )}
    </div>
  );
}
