export { createAdminProject, updateAdminProject, deleteAdminProject, setAdminProjectPublished, uploadImage } from '@/features/projects/api';
import { unwrapRequest } from '@/lib/api/client';
import { portfolioApi } from '@/lib/redux/api';
import { store } from '@/lib/redux/store';
import type { Project } from './types';
export const getAdminProjects = () => unwrapRequest(store.dispatch(portfolioApi.endpoints.getAdminProjects.initiate())) as Promise<Project[]>;
