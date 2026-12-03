import { unwrapRequest } from '@/lib/api/client';
import { portfolioApi } from '@/lib/redux/api';
import { store } from '@/lib/redux/store';
import type { ContactInput } from './schemas';

export const submitContact = (payload: ContactInput) =>
  unwrapRequest(store.dispatch(portfolioApi.endpoints.submitContact.initiate(payload)));

export const setMessageRead = (id: string, isRead: boolean) =>
  unwrapRequest(store.dispatch(portfolioApi.endpoints.setMessageRead.initiate({ id, isRead })));

export const removeMessage = (id: string) => unwrapRequest(store.dispatch(portfolioApi.endpoints.deleteMessage.initiate(id)));
