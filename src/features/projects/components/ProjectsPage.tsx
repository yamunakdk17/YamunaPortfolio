// import { EmptyState } from '@/components/ui/RequestState';
// import SectionHead from '@/components/ui/SectionHead';
// import { listProjects } from '../server/repository';
// import ProjectGrid from './ProjectGrid';

// export default async function ProjectsPage() {
//   const projects = await listProjects({ publishedOnly: true });
//   return (
//     <section className="section public-projects">
//       <SectionHead
//         heading="h1"
//         sec={{ kicker: 'Portfolio', title: "Projects I've {built}.", lead: 'Published projects from my portfolio.' }}
//       />
//       {projects.length ? (
//         <ProjectGrid projects={projects} cardClassName="public-project-card" />
//       ) : (
//         <EmptyState>No projects have been published yet.</EmptyState>
//       )}
//     </section>
//   );
// }

import { EmptyState } from '@/components/ui/RequestState';
import SectionHead from '@/components/ui/SectionHead';

import { listProjects } from '../server/repository';
import ProjectCard from './ProjectCard';

export default async function ProjectsPage() {
  const projects = await listProjects({ publishedOnly: true });

  return (
    <section className="section public-projects">
      <SectionHead
        heading="h1"
        sec={{
          kicker: 'Portfolio',
          title: "Projects I've {built}.",
          lead: 'Explore my latest projects and work.',
        }}
      />

      {projects.length > 0 ? (
        <div className="pgrid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              className="public-project-card"
            />
          ))}
        </div>
      ) : (
        <EmptyState>No projects have been published yet.</EmptyState>
      )}
    </section>
  );
}
