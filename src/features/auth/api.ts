import { unwrapRequest } from '@/lib/api/client';
import { portfolioApi } from '@/lib/redux/api';
import { store } from '@/lib/redux/store';
import type { LoginInput } from './schemas';

export const loginAdmin = (payload: LoginInput) => unwrapRequest(store.dispatch(portfolioApi.endpoints.loginAdmin.initiate(payload)));
export const logoutAdmin = () => unwrapRequest(store.dispatch(portfolioApi.endpoints.logoutAdmin.initiate()));
