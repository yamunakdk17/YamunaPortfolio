import Reveal from './Reveal';
import { SparkIcon } from './Icons';
import { titleParts } from '@/lib/utils';
import type { SectionConfig } from '@/features/site/types';

type Head = Pick<SectionConfig, 'kicker' | 'title' | 'lead'> & { id?: string };

/** "Projects I've {built}" renders the braced part as a gradient <em>. */
export default function SectionHead({ sec, heading: Heading = 'h2' }: { sec: Head; heading?: 'h1' | 'h2' }) {
  return (
    <Reveal className="sec-head">
      <span className="chip">
        <SparkIcon />
        {sec.kicker}
      </span>
      <Heading className="h2">
        {titleParts(sec.title).map((part, index) => (part.em ? <em key={index}>{part.text}</em> : part.text))}
      </Heading>
      {sec.lead && sec.id !== 'contact' ? <p className="lead">{sec.lead}</p> : null}
    </Reveal>
  );
}
