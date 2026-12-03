// import {
//   DownloadIcon,
//   GithubIcon,
//   GridIcon,
//   InstagramIcon,
//   LinkedinIcon,
//   MailIcon,
// } from '@/components/ui/Icons';
// import { initials, safeUrl } from '@/lib/utils';
// import type { HeroProfile } from '@/features/portfolio/types';

// type HeroSectionProps = {
//   cvUrl?: string;
//   profile: HeroProfile;
// };

// export default function HeroSection({ cvUrl, profile }: HeroSectionProps) {
//   const socialLinks = [
//     {
//       href: profile.github,
//       icon: <GithubIcon />,
//       label: 'GitHub',
//     },
//     {
//       href: profile.linkedin,
//       icon: <LinkedinIcon />,
//       label: 'LinkedIn',
//     },
//     {
//       href: profile.instagram,
//       icon: <InstagramIcon />,
//       label: 'Instagram',
//     },
//     {
//       href: profile.email ? `mailto:${profile.email}` : '',
//       icon: <MailIcon />,
//       label: 'Email',
//     },
//   ].filter((link) => link.href);

//   const buttonBase =
//     'group inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8a4f0]';

//   return (
//     <section
//       id="home"
//       className="relative flex min-h-screen items-center px-6 py-20 sm:px-8 lg:px-10">
//       <div className="mx-auto w-full max-w-5xl">
//         <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
//           <div className="relative w-fit shrink-0">
//             <div
//               aria-hidden="true"
//               className="absolute inset-0 -z-10 scale-125 rounded-full bg-gradient-to-br from-[#f4b8c9]/40 to-[#b8a4f0]/40 blur-2xl"
//             />

//             <div className="rounded-full bg-gradient-to-br from-[#f4b8c9] via-[#d9b3c9] to-[#b8a4f0] p-[3px] shadow-[0_0_35px_rgba(184,164,240,0.4)]">
//               <div className="flex size-28 items-center justify-center overflow-hidden rounded-full border-4 border-[#0b0a10] bg-[#14121c] sm:size-32 md:size-36">
//                 {profile.imageUrl ? (
//                   <img
//                     src={profile.imageUrl}
//                     alt={profile.name || 'Profile'}
//                     className="h-full w-full object-cover"
//                   />
//                 ) : (
//                   <span className="bg-gradient-to-r from-[#f4b8c9] to-[#b8a4f0] bg-clip-text text-3xl font-semibold text-transparent sm:text-4xl">
//                     {initials(profile.name || 'Profile')}
//                   </span>
//                 )}
//               </div>
//             </div>

//             <span className="absolute right-2 bottom-2 flex size-4 items-center justify-center rounded-full bg-[#0b0a10] sm:right-2.5 sm:bottom-2.5">
//               <span className="relative flex size-2.5">
//                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
//                 <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
//               </span>
//             </span>
//           </div>

//           <div className="flex flex-col items-start gap-2">
//             <div className="flex flex-wrap items-center gap-2.5">
//               <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/90 backdrop-blur">
//                 <span className="text-sm leading-none text-[#d9b3c9]">+</span>
//                 Let&apos;s meet!
//               </span>

//               <span className="text-[10px] font-medium tracking-[0.18em] text-[#d9b3c9] uppercase">
//                 Personal Portfolio
//               </span>
//             </div>

//             <p className="text-xs text-white/60 sm:text-sm">
//               <span className="text-white/90">{profile.specialization}</span>
//               <span className="mx-2 text-white/30">•</span>
//               {profile.location}
//             </p>
//           </div>
//         </div>

//         <h1
//           className="mt-7 text-4xl leading-[1.04] font-semibold tracking-tight sm:mt-8 sm:text-5xl md:text-6xl lg:text-7xl"
//           aria-label={`${profile.name}, ${profile.role}`}>
//           <span className="block" style={{ color: profile.nameColor || '#ffffff' }}>{profile.name}</span>

//           <span className="block pb-1.5" style={{ color: profile.roleColor || '#d9b3c9' }}>
//             {profile.role}
//           </span>
//         </h1>

//         <div className="mt-4 h-px w-full max-w-[560px] bg-gradient-to-r from-[#d9b3c9]/80 via-[#b8a4f0]/40 to-transparent" />

//         <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
//         </p>

//         <div className="mt-6">
//           <div className="flex flex-wrap items-center gap-2.5">
//             <a
//               href="#work"
//               className={`${buttonBase} shrink-0 bg-gradient-to-r from-[#f4b8c9] to-[#b8a4f0] text-[#1a1425] shadow-[0_6px_16px_-8px_rgba(184,164,240,0.8)] hover:-translate-y-0.5`}>
//               View My Work
//               <GridIcon />
//             </a>

//             {cvUrl ? (
//               <a
//                 href={cvUrl}
//                 download={`${profile.name.trim().replace(/\s+/g, '-') || 'Portfolio'}-CV.pdf`}
//                 className={`${buttonBase} border border-white/15 bg-white/[0.03] text-white/85 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.07] hover:text-white`}>
//                 Download CV
//                 <DownloadIcon />
//               </a>
//             ) : (
//               <button
//                 type="button"
//                 disabled
//                 className={`${buttonBase} cursor-not-allowed border border-white/10 bg-white/[0.02] text-white/40`}>
//                 Download CV
//                 <DownloadIcon  />
//               </button>
//             )}
//           </div>

//           {socialLinks.length > 0 ? (
//             <div className="mt-2.5 flex items-center gap-1.5">
//               {socialLinks.map(({ href, icon, label }) => (
//                 <a
//                   key={label}
//                   href={safeUrl(href)}
//                   aria-label={label}
//                   {...(href.startsWith('mailto:')
//                     ? {}
//                     : {
//                         target: '_blank',
//                         rel: 'noopener noreferrer',
//                       })}
//                   className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b8a4f0]/50 hover:bg-white/[0.08] hover:text-white sm:size-10">
//                   {icon}
//                 </a>
//               ))}
//             </div>
//           ) : null}
//         </div>
//       </div>
//     </section>
//   );
// }
import {
  DownloadIcon,
  GithubIcon,
  GridIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
} from '@/components/ui/Icons';
import { initials, lum, safeUrl } from '@/lib/utils';
import type { HeroProfile } from '@/features/portfolio/types';

type HeroSectionProps = {
  cvUrl?: string;
  profile: HeroProfile;
};

/* The default colors the admin form saves when nobody picked a custom color. */
const ADMIN_DEFAULT_NAME = '#ffffff';
const ADMIN_DEFAULT_ROLE = '#d9b3c9';

/**
 * Returns a CSS color that is readable in BOTH dark and light mode.
 * - No custom color (or the untouched default) -> the site's theme color.
 * - Custom color readable in both modes        -> use it as it is.
 * - Custom color readable in one mode only     -> use it there, theme color in the other.
 * `light-dark(a, b)` picks `a` in light mode and `b` in dark mode (the site already sets color-scheme).
 */
function themeColor(custom: string, adminDefault: string, themeToken: string): string {
  const value = (custom || '').trim().toLowerCase();
  if (!/^#[0-9a-f]{6}$/.test(value) || value === adminDefault) return themeToken;

  const brightness = lum(value);
  const readableOnDark = brightness >= 0.45;
  const readableOnLight = brightness <= 0.55;

  if (readableOnDark && readableOnLight) return value;
  if (readableOnDark) return `light-dark(${themeToken}, ${value})`;
  if (readableOnLight) return `light-dark(${value}, ${themeToken})`;
  return themeToken;
}

export default function HeroSection({ cvUrl, profile }: HeroSectionProps) {
  const introduction =
    'I design interfaces, build APIs and shape databases, then ship them as complete web apps.';
  const socialLinks = [
    { href: profile.github, icon: <GithubIcon />, label: 'GitHub' },
    { href: profile.linkedin, icon: <LinkedinIcon />, label: 'LinkedIn' },
    { href: profile.instagram, icon: <InstagramIcon />, label: 'Instagram' },
    {
      href: profile.email ? `mailto:${profile.email}` : '',
      icon: <MailIcon />,
      label: 'Email',
    },
  ].filter((link) => link.href);

  const nameColor = themeColor(profile.nameColor, ADMIN_DEFAULT_NAME, 'var(--text)');
  const roleColor = themeColor(profile.roleColor, ADMIN_DEFAULT_ROLE, 'var(--g1)');

  const buttonBase =
    'group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--g2)]';

  /* The icon components have no size of their own, so every icon sits in a fixed-size box. */
  const buttonIcon = 'inline-flex size-4 shrink-0 [&>svg]:size-full';

  return (
    <section
      id="home"
      className="section relative flex min-h-[calc(100svh-4rem)] items-center !pl-5 !pt-16 !pb-8 sm:!pl-7 sm:!pt-20 sm:!pb-10">
      <div className="w-full max-w-none">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
          {/* Avatar */}
          <div className="relative w-fit shrink-0">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 scale-125 rounded-full bg-gradient-to-br from-[#f4b8c9]/40 to-[#b8a4f0]/40 blur-2xl"
            />

            <div className="rounded-full bg-gradient-to-br from-[#f4b8c9] via-[#d9b3c9] to-[#b8a4f0] p-[3px] shadow-[0_0_35px_rgba(184,164,240,0.4)]">
              <div className="flex size-28 items-center justify-center overflow-hidden rounded-full border-4 border-[color:var(--bg)] bg-[color:var(--card)] sm:size-32 md:size-36">
                {profile.imageUrl ? (
                  <img
                    src={profile.imageUrl}
                    alt={profile.name || 'Profile'}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="bg-gradient-to-r from-[#f4b8c9] to-[#b8a4f0] bg-clip-text text-3xl font-semibold text-transparent sm:text-4xl">
                    {initials(profile.name || 'Profile')}
                  </span>
                )}
              </div>
            </div>

            <span className="absolute right-2 bottom-2 flex size-4 items-center justify-center rounded-full bg-[color:var(--bg)] sm:right-2.5 sm:bottom-2.5">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
              </span>
            </span>
          </div>

          {/* Chip, label, specialization + location */}
          <div className="flex flex-col items-start gap-2 -translate-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--line-strong)] bg-[color:var(--card)] px-3 py-1 text-base text-[color:var(--text)] backdrop-blur">
                <span className="text-base leading-none text-[color:var(--g1)]">+</span>
                Let&apos;s meet!
              </span>

              <span className="text-sm font-medium tracking-[0.18em] text-[color:var(--g1)] uppercase">
                Personal Portfolio
              </span>
            </div>

            <p className="text-lg text-[color:var(--muted)] sm:text-xl">
              <span className="text-[color:var(--text)]">{profile.specialization}</span>
              <span className="mx-2 text-[color:var(--line-strong)]">•</span>
              {profile.location}
            </p>
          </div>
        </div>

        {/* Name + role */}
        <h1
          className="mt-6 font-[family-name:var(--display)] text-[50px] leading-[52px] font-bold tracking-[-0.5px] break-words sm:mt-7 md:text-[54px] md:leading-[56px]"
          aria-label={`${profile.name}, ${profile.role}`}>
          <span className="block" style={{ color: nameColor }}>
            {profile.name}
          </span>

          <span className="block pb-1" style={{ color: roleColor }}>
            {profile.role}
          </span>
        </h1>

        <div className="mt-4 h-px w-full max-w-[560px] bg-gradient-to-r from-[var(--g1)] via-[var(--g2)] to-transparent opacity-70" />

        <p className="mt-4 max-w-2xl text-xl leading-relaxed text-[color:var(--muted)] sm:text-22px">
          {introduction}
        </p>

        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="projects"
              className={`${buttonBase} shrink-0 px-6 py-3 text-base no-underline bg-gradient-to-r from-[var(--g1)] to-[var(--g2)] text-[color:var(--on-grad)] shadow-[0_6px_16px_-8px_var(--g2)] hover:-translate-y-0.5`}>
              View My Work
              <span className={buttonIcon}>
                <GridIcon />
              </span>
            </a>

            {cvUrl ? (
              <a
                href={cvUrl}
                download={`${profile.name.trim().replace(/\s+/g, '-') || 'Portfolio'}-CV.pdf`}
                className={`${buttonBase} px-6 py-3 text-base no-underline border border-[color:var(--line-strong)] bg-[color:var(--card)] text-[color:var(--text)] hover:-translate-y-0.5 hover:border-[color:var(--g2)]`}>
                Download CV
                <span className={buttonIcon}>
                  <DownloadIcon />
                </span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className={`${buttonBase} px-6 py-3 text-base cursor-not-allowed border border-[color:var(--line)] bg-transparent text-[color:var(--muted)] opacity-60`}>
                Download CV
                <span className={buttonIcon}>
                  <DownloadIcon />
                </span>
              </button>
            )}
          </div>

          {socialLinks.length > 0 ? (
            <div className="mt-4 flex items-center gap-1.5">
              {socialLinks.map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={safeUrl(href)}
                  aria-label={label}
                  {...(href.startsWith('mailto:')
                    ? {}
                    : {
                        target: '_blank',
                        rel: 'noopener noreferrer',
                      })}
                  className="flex size-9 items-center justify-center rounded-full border border-[color:var(--line-strong)] bg-[color:var(--card)] text-[color:var(--muted)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--g2)] hover:text-[color:var(--text)] sm:size-10">
                  <span className="inline-flex size-[18px] [&>svg]:size-full sm:size-5">
                    {icon}
                  </span>
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
