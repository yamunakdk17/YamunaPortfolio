import { MailIcon } from '@/components/ui/Icons';
import Reveal from '@/components/ui/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import { SITE, section } from '@/features/site/config';
import { safeUrl } from '@/lib/utils';
import ContactForm from './ContactForm';
import CopyEmailButton from './CopyEmailButton';
import type { HeroProfile } from '@/features/portfolio/types';

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

export default function ContactSection({ profile }: { profile: HeroProfile }) {
  const sec = section('contact');
  const email = profile.email || SITE.email;
  const location = profile.location || SITE.location;
  const links = [
    ['GitHub', profile.github || SITE.github],
    ['LinkedIn', profile.linkedin || SITE.linkedin],
    ['Instagram', profile.instagram || SITE.instagram],
  ].filter(([, href]) => href);

  return (
    <section className="section" id={sec.id}>
      <SectionHead sec={sec} />
      <Reveal className="cta-card glass">
        <h3 className="grad">Let&apos;s work together on your next idea.</h3>
        <a className="btn btn-grad" href={`mailto:${email}`}>
          Email me <MailIcon />
        </a>
      </Reveal>
      <Reveal className="contact">
        <div className="cinfo glass">
          {sec.lead ? <p className="lead">{sec.lead}</p> : null}
          <ul className="details">
            <li>
              <span>Email</span>
              <span className="cp">
                <a href={`mailto:${email}`}>{email}</a>
                <CopyEmailButton email={email} />
              </span>
            </li>
            {SITE.phone ? (
              <li>
                <span>Phone</span>
                <a href={`tel:${String(SITE.phone).replace(/\s+/g, '')}`}>{SITE.phone}</a>
              </li>
            ) : null}
            {location ? (
              <li>
                <span>Location</span>
                <b style={{ fontWeight: 500 }}>{location}</b>
              </li>
            ) : null}
            {links.map(([label, href]) => (
              <li key={label}>
                <span>{label}</span>
                <a href={safeUrl(href)} target="_blank" rel="noopener">
                  {strip(href)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </Reveal>
    </section>
  );
}
