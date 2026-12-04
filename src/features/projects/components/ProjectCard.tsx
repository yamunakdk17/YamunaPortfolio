// 'use client';

// import { useRef, type CSSProperties, type PointerEvent } from 'react';
// import { ArrowIcon } from '@/components/ui/Icons';
// import Reveal from '@/components/ui/Reveal';
// import { PASTELS } from '@/features/site/config';
// import { isImageSource, safeUrl } from '@/lib/utils';
// import type { Project } from '../types';
// import Art from './Art';

// const canTilt = () =>
//   window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
//   !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// export default function ProjectCard({ project, index, className = '' }: { project: Project; index: number; className?: string }) {
//   const ref = useRef<HTMLElement>(null);
//   const color = PASTELS[index % PASTELS.length];
//   const hasImage = isImageSource(project.image);
//   const detailsUrl = project.slug ? `/projects/${encodeURIComponent(project.slug)}` : '';

//   const onMove = (event: PointerEvent<HTMLElement>) => {
//     const element = ref.current;
//     if (!element || !canTilt()) return;
//     const rect = element.getBoundingClientRect();
//     const x = (event.clientX - rect.left) / rect.width - 0.5;
//     const y = (event.clientY - rect.top) / rect.height - 0.5;
//     element.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
//   };
//   const onLeave = () => {
//     if (ref.current) ref.current.style.transform = '';
//   };

//   return (
//     <Reveal
//       as="article"
//       ref={ref}
//       className={`pcard ${className}${hasImage ? ' has-img' : ''}`.trim()}
//       style={{ '--c1': color } as CSSProperties}
//       onPointerMove={onMove}
//       onPointerLeave={onLeave}>
//       <div className="art">
//         {hasImage ? (
//           // eslint-disable-next-line @next/next/no-img-element -- admin-supplied and runtime-uploaded sources
//           <img src={project.image} alt={`${project.title} project preview`} loading="lazy" />
//         ) : (
//           <Art />
//         )}
//       </div>

//       <span className="pc-num" aria-hidden="true">
//         {String(index + 1).padStart(2, '0')}
//       </span>

//       <div className="pc-top">
//         <h3>{project.title}</h3>
//         <span>Project</span>
//       </div>

//       <div className="pc-bot">
//         {project.description ? <p className="pc-desc">{project.description}</p> : null}

//         {project.tags.length ? (
//           <ul className="ptags">
//             {project.tags.slice(0, 4).map((tag) => (
//               <li key={tag}>{tag}</li>
//             ))}
//           </ul>
//         ) : null}

//         <div className="pc-row">
//           {detailsUrl ? (
//             <a className="pc-link" href={detailsUrl}>
//               Details
//             </a>
//           ) : null}
//           {project.demo ? (
//             <a className="pc-link" href={safeUrl(project.demo)} target="_blank" rel="noopener noreferrer">
//               Live
//             </a>
//           ) : null}
//           {project.code ? (
//             <a className="pc-code" href={safeUrl(project.code)} target="_blank" rel="noopener noreferrer">
//               GitHub
//             </a>
//           ) : null}
//           {detailsUrl ? (
//             <a className="pc-go" href={detailsUrl} aria-label={`View ${project.title} details`}>
//               <ArrowIcon />
//             </a>
//           ) : null}
//         </div>
//       </div>
//     </Reveal>
//   );
// }

'use client';

import Link from 'next/link';
import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

import { ArrowIcon } from '@/components/ui/Icons';
import Reveal from '@/components/ui/Reveal';
import { PASTELS } from '@/features/site/config';
import { isImageSource, safeUrl } from '@/lib/utils';

import type { Project } from '../types';

const canTilt = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Fallback artwork */
function Svg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {children}
    </svg>
  );
}

function Art() {
  return (
    <Svg>
      <rect className="fill-white opacity-70" x="52" y="96" width="132" height="236" rx="26" />
      <rect className="fill-white" x="118" y="76" width="156" height="256" rx="28" />
      <circle className="fill-[color-mix(in_srgb,var(--c1)_68%,#5b3a8c)]" cx="196" cy="128" r="22" />
      <rect className="fill-[color-mix(in_srgb,var(--c1)_78%,#000)]" x="146" y="168" width="100" height="10" rx="5" />
      <rect className="fill-[color-mix(in_srgb,var(--c1)_78%,#000)]" x="158" y="188" width="76" height="8" rx="4" />
      <rect className="fill-[color-mix(in_srgb,var(--c1)_68%,#5b3a8c)]" x="146" y="238" width="18" height="46" rx="6" />
      <rect className="fill-[color-mix(in_srgb,var(--c1)_78%,#000)]" x="172" y="222" width="18" height="62" rx="6" />
      <rect className="fill-[color-mix(in_srgb,var(--c1)_68%,#5b3a8c)]" x="198" y="250" width="18" height="34" rx="6" />
      <rect className="fill-[color-mix(in_srgb,var(--c1)_78%,#000)]" x="224" y="232" width="18" height="52" rx="6" />
      <rect className="fill-white opacity-40" x="250" y="120" width="104" height="190" rx="24" />
      <circle className="fill-[color-mix(in_srgb,var(--c1)_68%,#5b3a8c)]" cx="278" cy="152" r="8" />
      <rect className="fill-white" x="268" y="180" width="66" height="9" rx="4.5" />
      <rect className="fill-white" x="268" y="200" width="48" height="9" rx="4.5" />
    </Svg>
  );
}

type ProjectCardProps = {
  project: Project;
  index: number;
  className?: string;
};

export default function ProjectCard({
  project,
  index,
  className = '',
}: ProjectCardProps) {
  const ref = useRef<HTMLElement>(null);
  const color = PASTELS[index % PASTELS.length];
  const hasImage = isImageSource(project.image);

  const detailsUrl = project.slug ? `/projects/${encodeURIComponent(project.slug)}` : '';

  const onMove = (event: PointerEvent<HTMLElement>) => {
    const element = ref.current;

    if (!element || !canTilt()) return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    element.style.transform = `
      perspective(1000px)
      rotateX(${(-y * 5).toFixed(2)}deg)
      rotateY(${(x * 6).toFixed(2)}deg)
      translateY(-4px)
    `;
  };

  const onLeave = () => {
    if (ref.current) {
      ref.current.style.transform = '';
    }
  };

  return (
    <Reveal
      as="article"
      ref={ref}
      data-cursor-hover
      className={`group relative isolate aspect-[1.18] overflow-hidden rounded-[28px] border border-transparent bg-[var(--c1)] text-[#2a1b33] transition-transform duration-300 hover:-translate-y-1 after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:rounded-[inherit] after:bg-[linear-gradient(to_top,var(--c1)_36%,color-mix(in_srgb,var(--c1)_72%,transparent)_58%,transparent_84%)] after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100 focus-within:after:opacity-100 [@media(min-width:1024px)_and_(max-width:1279px)]:aspect-[1.28] ${hasImage ? 'text-white after:bg-[linear-gradient(to_top,rgba(0,0,0,0.88)_32%,rgba(0,0,0,0.4)_62%,transparent_86%)]' : ''} ${className}`.trim()}
      style={{ '--c1': color } as CSSProperties}
      onPointerMove={onMove}
      onPointerLeave={onLeave}>
      <div className="absolute inset-0 [&>svg]:absolute [&>svg]:size-full [&>img]:absolute [&>img]:size-full [&>img]:object-cover">
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            loading="lazy"
          />
        ) : (
          <Art />
        )}
      </div>

      <span className="absolute top-7 right-[30px] z-[3] font-[family-name:var(--display)] text-[0.85rem] font-semibold opacity-50" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="pointer-events-none absolute top-[26px] right-[74px] left-7 z-[3]">
        <h3 className="m-0 font-[family-name:var(--display)] text-[1.2rem] leading-[1.2] font-bold tracking-[-0.01em]">{project.title}</h3>
        <span className="mt-1 block text-[0.88rem] opacity-70">Project</span>
      </div>

      <div className="pointer-events-none absolute right-7 bottom-[26px] left-7 z-[3] max-[560px]:right-[22px] max-[560px]:left-[22px] [&_a]:pointer-events-auto">
        {project.description ? <p className="mb-0 max-h-0 overflow-hidden text-[0.95rem] leading-[1.5] opacity-0 transition-[max-height,opacity,margin] duration-300 group-hover:mb-3.5 group-hover:max-h-[7.2em] group-hover:opacity-[0.88] group-focus-within:mb-3.5 group-focus-within:max-h-[7.2em] group-focus-within:opacity-[0.88] [@media(hover:none)]:hidden">{project.description}</p> : null}

        {project.tags.length > 0 ? (
          <ul className="mb-4 flex list-none flex-wrap gap-2 p-0">
            {project.tags.slice(0, 4).map((tag) => (
              <li className="rounded-full bg-white px-[18px] py-[7px] font-[family-name:var(--display)] text-[0.9rem] font-medium text-[#1b1622]" key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}

        <div className="flex items-center justify-between gap-3">
          {detailsUrl ? (
            <Link className="relative z-[4] inline-flex items-center gap-2 font-[family-name:var(--display)] font-semibold text-current no-underline after:absolute after:inset-0 after:z-[1] after:rounded-[40px] after:content-['']" href={detailsUrl}>
              Details
            </Link>
          ) : null}

          {project.demo ? (
            <a
              className="relative z-[4] inline-flex items-center gap-2 font-[family-name:var(--display)] font-semibold text-current no-underline after:absolute after:inset-0 after:z-[1] after:rounded-[40px] after:content-['']"
              href={safeUrl(project.demo)}
              target="_blank"
              rel="noopener noreferrer">
              Live
            </a>
          ) : null}

          {project.code ? (
            <a
              className="relative z-[4] rounded-full border border-current/40 px-3.5 py-[5px] font-[family-name:var(--display)] text-[0.88rem] font-medium text-current no-underline transition hover:bg-white/45"
              href={safeUrl(project.code)}
              target="_blank"
              rel="noopener noreferrer">
              GitHub
            </a>
          ) : null}

          {detailsUrl ? (
            <Link
              className="ml-auto grid size-12 flex-none place-items-center rounded-full bg-white text-[#1b1622] transition-transform duration-300 group-hover:scale-[1.06] [&>svg]:size-[18px] [&>svg]:-rotate-45 [&>svg]:transition-transform [&>svg]:duration-300 group-hover:[&>svg]:rotate-0"
              href={detailsUrl}
              aria-label={`View ${project.title} details`}>
              <ArrowIcon />
            </Link>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}
