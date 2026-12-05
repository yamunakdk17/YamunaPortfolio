export type ProjectImages = [string, string, string, string];

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  images: ProjectImages;
  tags: string[];
  demo: string;
  code: string;
  published: boolean;
  createdAt?: string;
}

/** Shape persisted in the development JSON store. */
export type StoredProject = Project;

export interface ProjectInput {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  images: ProjectImages;
  project_url: string;
  github_url: string;
  published: boolean;
}
