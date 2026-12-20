export type DemoStill = {src: string; alt: string; width: number; height: number};

export const demoStills = {
  atlas: {
    src: '/images/atlas-demo.webp',
    alt: 'Atlas demo showing the location and care fields of the facility search',
    width: 901,
    height: 310,
  },
  speaksmart: {
    src: '/images/speaksmart-demo.webp',
    alt: 'SpeakSmart demo with the presentation upload and analysis panels',
    width: 927,
    height: 403,
  },
} satisfies Record<string, DemoStill>;

export function getDemoStill(slug: string) {
  const stills: Partial<Record<string, DemoStill>> = demoStills;
  return stills[slug];
}
