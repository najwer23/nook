import { apiOrigin } from '@app/api/apiOrigin';
import type { FetchClientBaseResponse } from '@app/fetchclient/FetchClient.types';
import { fetchClientConfig } from '@app/fetchclient/fetchClientConfig';
import { fetchClientExecute } from '@app/fetchclient/fetchClientExecute';
import { storageItemRemove } from '@app/storage/storageItemRemove';

export type QueryLogoutResponse = FetchClientBaseResponse;

export const queryLogout = async (): Promise<QueryLogoutResponse> => {
  const endpointUrl = new URL(`${apiOrigin()}/auth/jwt/logout`);

  try {
    return await fetchClientExecute<QueryLogoutResponse>(endpointUrl, fetchClientConfig({ method: 'POST' }));
  } finally {
    storageItemRemove(sessionStorage, 'tokenJWTaccess');
  }
};
