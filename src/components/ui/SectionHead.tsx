import Reveal from './Reveal';
import { SparkIcon } from './Icons';
import { titleParts } from '@/lib/utils';
import type { SectionConfig } from '@/features/site/types';

type Head = Pick<SectionConfig, 'kicker' | 'title' | 'lead'> & { id?: string };

/** "Projects I've {built}" renders the braced part as a gradient <em>. */
export default function SectionHead({ sec, heading: Heading = 'h2' }: { sec: Head; heading?: 'h1' | 'h2' }) {
  return (
    <Reveal className="group mb-[clamp(1.8rem,3vw,2.6rem)]">
      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[color:var(--line-strong)] bg-[color-mix(in_srgb,var(--card)_60%,transparent)] px-4 py-[7px] font-[family-name:var(--display)] text-sm font-medium">
        <SparkIcon className="size-[13px] text-[color:var(--g1)] transition-transform duration-500 group-hover:rotate-90" />
        {sec.kicker}
      </span>
      <Heading className="mt-[18px] font-[family-name:var(--display)] text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.12] font-bold tracking-[-0.015em]">
        {titleParts(sec.title).map((part, index) => (
          part.em
            ? <em className="bg-gradient-to-r from-[color:var(--g1)] to-[color:var(--g2)] bg-clip-text not-italic text-transparent" key={index}>{part.text}</em>
            : part.text
        ))}
      </Heading>
      {sec.lead && sec.id !== 'contact' ? (
        <p className="mt-4 max-w-[56ch] text-[color:var(--muted)]">{sec.lead}</p>
      ) : null}
    </Reveal>
  );
}
