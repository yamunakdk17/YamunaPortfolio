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
    <section className="pt-[clamp(3.5rem,7vw,6rem)]" id={sec.id}>
      <SectionHead sec={sec} />
      <Reveal className="mb-[18px] flex flex-wrap items-center justify-between gap-5 rounded-[36px] border border-[color:var(--line)] bg-[color:var(--card)] p-[clamp(1.8rem,4vw,3rem)]">
        <h3 className="m-0 max-w-[18ch] bg-gradient-to-r from-[color:var(--g1)] to-[color:var(--g2)] bg-clip-text font-[family-name:var(--display)] text-[clamp(1.7rem,3.6vw,2.8rem)] leading-[1.15] font-bold text-transparent">Let&apos;s work together on your next idea.</h3>
        <a className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[color:var(--g1)] to-[color:var(--g2)] px-7 py-3.5 font-[family-name:var(--display)] font-semibold text-[color:var(--on-grad)] no-underline transition hover:-translate-y-px [&>svg]:size-4 [&>svg]:shrink-0" href={`mailto:${email}`}>
          Email me <MailIcon />
        </a>
      </Reveal>
      <Reveal className="grid grid-cols-1 items-start gap-[18px] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="rounded-[28px] border border-[color:var(--line)] bg-[color:var(--card)] p-[clamp(1.4rem,3vw,2.2rem)]">
          {sec.lead ? <p className="mb-5 text-[color:var(--muted)]">{sec.lead}</p> : null}
          <ul className="m-0 list-none p-0 [&>li]:grid [&>li]:grid-cols-[92px_minmax(0,1fr)] [&>li]:border-t [&>li]:border-[color:var(--line)] [&>li]:py-3.5 [&>li>span:first-child]:text-[color:var(--muted)] [&_a]:break-words [&_a]:no-underline [&_a:hover]:text-[color:var(--g2)] [&_b]:font-medium">
            <li>
              <span>Email</span>
              <span className="flex flex-wrap items-center gap-3">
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
