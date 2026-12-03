import Reveal from '@/components/ui/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import { section } from '@/features/site/config';
import type { TimelineEntry } from '@/features/portfolio/types';

function Timeline({ entries, label }: { entries: TimelineEntry[]; label: string }) {
  if (!entries.length) {
    return <p className="request-state">There is no {label.toLowerCase()} to display yet.</p>;
  }
  return (
    <ol className="tl">
      {entries.map((entry) => (
        <li key={entry.id}>
          <div className="when">{entry.when}</div>
          <h4>{entry.title}</h4>
          <div className="org">{entry.org}</div>
          <p>{entry.note}</p>
        </li>
      ))}
    </ol>
  );
}

export default function ResumeSection({ experience, education }: { experience: TimelineEntry[]; education: TimelineEntry[] }) {
  const sec = section('resume');
  return (
    <section className="section" id={sec.id}>
      <SectionHead sec={sec} />
      <Reveal className="resume">
        <div className="rcard glass">
          <h3>Experience</h3>
          <Timeline entries={experience} label="Experience" />
        </div>
        <div className="rcard glass">
          <h3>Education</h3>
          <Timeline entries={education} label="Education" />
        </div>
      </Reveal>
    </section>
  );
}
