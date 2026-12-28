import { apiOrigin } from '@app/api/apiOrigin';
import type { FetchClientBaseResponse } from '@app/fetchclient/FetchClient.types';
import { fetchClientConfig } from '@app/fetchclient/fetchClientConfig';
import { fetchClientExecute } from '@app/fetchclient/fetchClientExecute';

export type QueryCheckAccessResponse = FetchClientBaseResponse;

export const queryCheckAccess = (): Promise<QueryCheckAccessResponse> => {
  const endpointUrl = new URL(`${apiOrigin()}/auth/jwt/check-access`);

  return fetchClientExecute<QueryCheckAccessResponse>(endpointUrl, fetchClientConfig({ method: 'POST' }));
};
