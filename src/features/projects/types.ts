export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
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
  project_url: string;
  github_url: string;
  published: boolean;
}
