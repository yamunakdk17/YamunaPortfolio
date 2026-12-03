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
      <rect className="p4" x="52" y="96" width="132" height="236" rx="26" />
      <rect className="p1" x="118" y="76" width="156" height="256" rx="28" />
      <circle className="p2" cx="196" cy="128" r="22" />
      <rect className="p3" x="146" y="168" width="100" height="10" rx="5" />
      <rect className="p3" x="158" y="188" width="76" height="8" rx="4" />
      <rect className="p2" x="146" y="238" width="18" height="46" rx="6" />
      <rect className="p3" x="172" y="222" width="18" height="62" rx="6" />
      <rect className="p2" x="198" y="250" width="18" height="34" rx="6" />
      <rect className="p3" x="224" y="232" width="18" height="52" rx="6" />
      <rect className="p4" x="250" y="120" width="104" height="190" rx="24" />
      <circle className="p2" cx="278" cy="152" r="8" />
      <rect className="p1" x="268" y="180" width="66" height="9" rx="4.5" />
      <rect className="p1" x="268" y="200" width="48" height="9" rx="4.5" />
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
      className={`pcard ${className}${hasImage ? ' has-img' : ''}`.trim()}
      style={{ '--c1': color } as CSSProperties}
      onPointerMove={onMove}
      onPointerLeave={onLeave}>
      <div className="art">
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

      <span className="pc-num" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="pc-top">
        <h3>{project.title}</h3>
        <span>Project</span>
      </div>

      <div className="pc-bot">
        {project.description ? <p className="pc-desc">{project.description}</p> : null}

        {project.tags.length > 0 ? (
          <ul className="ptags">
            {project.tags.slice(0, 4).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}

        <div className="pc-row">
          {detailsUrl ? (
            <Link className="pc-link" href={detailsUrl}>
              Details
            </Link>
          ) : null}

          {project.demo ? (
            <a
              className="pc-link"
              href={safeUrl(project.demo)}
              target="_blank"
              rel="noopener noreferrer">
              Live
            </a>
          ) : null}

          {project.code ? (
            <a
              className="pc-code"
              href={safeUrl(project.code)}
              target="_blank"
              rel="noopener noreferrer">
              GitHub
            </a>
          ) : null}

          {detailsUrl ? (
            <Link
              className="pc-go"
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
