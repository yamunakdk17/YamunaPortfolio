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
    <footer className="foot" id="foot">
      <p className="foot-name" aria-hidden="true">
        {profile.name || SITE.name}
      </p>
      <div className="in">
        <FooterCopyright name={profile.name || SITE.name} />
        {socials.length ? (
          <div className="socials">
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
