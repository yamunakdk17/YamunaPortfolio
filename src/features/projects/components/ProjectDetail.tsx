// import { safeUrl } from '@/lib/utils';
// import type { Project } from '../types';

// export default function ProjectDetail({ project }: { project: Project }) {
//   return (
//     <section className="section public-project-detail">
//       <a className="btn btn-text back-projects" href="/projects">
//         ← Back to projects
//       </a>
//       <article className="project-detail-card rcard glass">
//         {project.image ? (
//           // eslint-disable-next-line @next/next/no-img-element -- admin-supplied and runtime-uploaded sources
//           <img className="project-detail-image" src={project.image} alt={`${project.title} project`} />
//         ) : null}
//         <div className="project-detail-content">
//           <span className="chip">Project</span>
//           <h1 className="grad">{project.title}</h1>
//           <p>{project.description}</p>
//           {project.tags.length ? (
//             <ul className="ptags project-detail-tags">
//               {project.tags.map((tag) => (
//                 <li key={tag}>{tag}</li>
//               ))}
//             </ul>
//           ) : null}
//           <div className="project-detail-links">
//             {project.demo ? (
//               <a className="btn btn-grad" href={safeUrl(project.demo)} target="_blank" rel="noopener noreferrer">
//                 Live project
//               </a>
//             ) : null}
//             {project.code ? (
//               <a className="btn btn-out" href={safeUrl(project.code)} target="_blank" rel="noopener noreferrer">
//                 GitHub
//               </a>
//             ) : null}
//           </div>
//         </div>
//       </article>
//     </section>
//   );
// }

import Link from 'next/link';

import { safeUrl } from '@/lib/utils';
import type { Project } from '../types';

export default function ProjectDetailsPage({ project }: { project: Project }) {
  return (
    <section className="section public-project-detail">
      <Link className="btn btn-text back-projects" href="/projects">
        ← Back to projects
      </Link>

      <article className="project-detail-card rcard glass">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="project-detail-image"
            src={project.image}
            alt={`${project.title} project`}
          />
        ) : null}

        <div className="project-detail-content">
          <span className="chip">Project</span>

          <h1 className="grad">{project.title}</h1>

          {project.description ? <p>{project.description}</p> : null}

          {project.tags.length > 0 ? (
            <ul className="ptags project-detail-tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          ) : null}

          <div className="project-detail-links">
            {project.demo ? (
              <a
                className="btn btn-grad"
                href={safeUrl(project.demo)}
                target="_blank"
                rel="noopener noreferrer">
                Live project ↗
              </a>
            ) : null}

            {project.code ? (
              <a
                className="btn btn-out"
                href={safeUrl(project.code)}
                target="_blank"
                rel="noopener noreferrer">
                GitHub
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </section>
  );
}
