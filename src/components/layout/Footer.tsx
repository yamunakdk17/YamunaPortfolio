import { SITE } from '@/features/site/config';
import { safeUrl } from '@/lib/utils';
import FooterCopyright from './FooterCopyright';
import type { HeroProfile } from '@/features/portfolio/types';

export default function Footer({ profile }: { profile: HeroProfile }) {
  const socials = [
    ['GitHub', profile.github || SITE.github],
    ['LinkedIn', profile.linkedin || SITE.linkedin],
    ['Instagram', profile.instagram || SITE.instagram],
  ].filter(([, href]) => href);

  return (
    <footer
      className="relative z-[1] mx-auto mt-[clamp(3rem,6vw,5rem)] max-w-[1240px] px-[clamp(16px,3vw,32px)] pb-10 text-[0.92rem] text-[color:var(--muted)]"
      id="foot">
      <p
        className="
    mb-[26px]
    w-full
    text-full
    font-[family-name:var(--display)]
    text-[clamp(1.5rem,5.5vw,5rem)]
    leading-[1.05]
    font-extrabold
    tracking-[-0.04em]
    whitespace-nowrap
    bg-gradient-to-b
    from-[color-mix(in_srgb,var(--g2)_60%,transparent)]
    to-transparent
    bg-clip-text
    text-transparent
    select-none
  "
        aria-hidden="true">
        {profile.name || SITE.name}
      </p>
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 border-t border-[color:var(--line)] pt-[26px]">
        <FooterCopyright name={profile.name || SITE.name} />
        {socials.length ? (
          <div className="flex gap-[22px] [&>a]:no-underline [&>a:hover]:text-[color:var(--g2)]">
            {socials.map(([label, href]) => (
              <a key={label} href={safeUrl(href)} target="_blank" rel="noopener">
                {label}
              </a>
            ))}
          </div>
        ) : null}
        <span>Designed and built by hand.</span>
      </div>
    </footer>
  );
}
