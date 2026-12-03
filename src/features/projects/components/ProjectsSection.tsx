// import { ArrowIcon } from '@/components/ui/Icons';
// import { EmptyState } from '@/components/ui/RequestState';
// import SectionHead from '@/components/ui/SectionHead';
// import { section } from '@/features/site/config';
// import { listProjects } from '../server/repository';
// import ProjectGrid from './ProjectGrid';

// export default async function ProjectsSection() {
//   const sec = section('work');
//   const projects = await listProjects({ publishedOnly: true });

//   return (
//     <section className="section" id={sec.id}>
//       <SectionHead sec={sec} />
//       {projects.length ? (
//         <>
//           <ProjectGrid projects={projects} id="projects" />
//           <a className="btn btn-out projects-more" href="/projects">
//             View all projects <ArrowIcon />
//           </a>
//         </>
//       ) : (
//         <EmptyState>Projects will appear here as they are published.</EmptyState>
//       )}
//     </section>
//   );
// }

import Link from 'next/link';

import { ArrowIcon } from '@/components/ui/Icons';
import { EmptyState } from '@/components/ui/RequestState';
import SectionHead from '@/components/ui/SectionHead';
import { section } from '@/features/site/config';

import { listProjects } from '../server/repository';
import ProjectCard from './ProjectCard';

export default async function ProjectsSection() {
  const sec = section('work');
  const projects = await listProjects({ publishedOnly: true });

  return (
    <section className="section" id={sec.id}>
      <SectionHead sec={sec} />

      {projects.length > 0 ? (
        <>
          <div className="pgrid" id="projects">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <Link className="btn btn-out projects-more" href="/projects">
            View all projects <ArrowIcon />
          </Link>
        </>
      ) : (
        <EmptyState>Projects will appear here as they are published.</EmptyState>
      )}
    </section>
  );
}
