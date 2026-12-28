import { apiOrigin } from '@app/api/apiOrigin';
import type { FetchClientBaseResponse } from '@app/fetchclient/FetchClient.types';
import { fetchClientConfig } from '@app/fetchclient/fetchClientConfig';
import { fetchClientExecute } from '@app/fetchclient/fetchClientExecute';

export type QueryTestPayload = Record<string, string>;

export type QueryTestResponse = FetchClientBaseResponse;

export const queryTest = (payload: QueryTestPayload): Promise<QueryTestResponse> => {
  const endpointUrl = new URL(`${apiOrigin()}/calisthenics/ex/create`);

  return fetchClientExecute<QueryTestResponse>(endpointUrl, fetchClientConfig({ method: 'POST', body: payload }));
};
