import { ArrowRight, Layers, MapPinned, Images, Rotate3d } from 'lucide-react';
import Reveal from './Reveal';

const features = [
  {
    icon: Rotate3d,
    title: '360° Virtual Walkthrough',
    copy: 'Move room to room at your own pace.',
  },
  {
    icon: Layers,
    title: 'Interactive Floor Plans',
    copy: 'Read the layout before you visit.',
  },
  {
    icon: Images,
    title: 'High-Quality Photos & Videos',
    copy: 'Editorial photography, true to the light.',
  },
  {
    icon: MapPinned,
    title: 'Location & Neighborhood Insights',
    copy: 'Schools, dining and yields nearby.',
  },
];

type AboutProps = {
  onStartTour: () => void;
};

export default function About({ onStartTour }: AboutProps) {
  return (
    <section id="about" className="scroll-mt-24 border-y border-line/70 bg-ivory py-16 sm:py-20">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-5 bg-gold" />
              <span className="eyebrow text-navy/65">About BrightNexa</span>
            </div>
            <h2 className="mt-5 max-w-[520px] text-[26px] font-medium leading-[1.25] tracking-[-0.025em] text-navy sm:text-[32px]">
              A Dubai investment house, engineered around data and quiet architecture.
            </h2>
            <p className="mt-5 max-w-[520px] text-[13.5px] leading-[1.8] text-ink/70">
              We advise private investors on prime residential assets across Dubai, pairing a
              curated portfolio with AI-assisted valuation and immersive digital viewings. Every
              listing is walked, measured and priced by our own team before it reaches you.
            </p>
            <button type="button" onClick={onStartTour} className="mt-7 link-arrow">
              Explore the 3D experience
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line bg-white text-navy">
                    <feature.icon className="h-4 w-4" strokeWidth={1.4} />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-medium text-navy">{feature.title}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted">{feature.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
