import { DownloadIcon } from '@/components/ui/Icons';
import Reveal from '@/components/ui/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import { EmptyState } from '@/components/ui/RequestState';
import { SITE, section } from '@/features/site/config';
import ServicesSection from '@/features/about/components/ServicesSection';
import type { About } from '@/features/portfolio/types';
import type { HeroProfile } from '@/features/portfolio/types';

export default function AboutSection({ about, cvUrl, profile }: { about: About; cvUrl: string; profile: HeroProfile }) {
  const sec = section('about');
  const paragraphs = [about.description, about.additionalDescription].filter(Boolean);
  const name = profile.name || SITE.name;
  const role = profile.role || SITE.role;
  const email = profile.email || SITE.email;
  const location = profile.location || SITE.location;
  const rows: [string, string][] = [
    ['Name', name],
    ['Role', role],
    ['Email', email],
  ];
  if (SITE.phone) rows.push(['Phone', SITE.phone]);
  if (location) rows.push(['Location', location]);

  return (
    <section className="section" id={sec.id}>
      <SectionHead sec={{ ...sec, title: about.title || sec.title }} />
      <Reveal className="bento">
        <div className="b-text glass">
          {paragraphs.length ? paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          )) : <EmptyState>About information has not been added yet.</EmptyState>}
        </div>
        <div className="b-info glass">
          <ul className="info">
            {rows.map(([label, value]) => (
              <li key={label}>
                <span>{label}</span>
                <b>{value}</b>
              </li>
            ))}
          </ul>
          {cvUrl ? (
            <a className="btn btn-grad" href={cvUrl} target="_blank" rel="noopener">
              Download CV <DownloadIcon />
            </a>
          ) : null}
        </div>
      </Reveal>
      <ServicesSection />
    </section>
  );
}
