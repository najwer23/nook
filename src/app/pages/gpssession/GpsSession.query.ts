import { apiOrigin } from '@app/api/apiOrigin';
import type { FetchClientBaseResponse } from '@app/fetchclient/FetchClient.types';
import { fetchClientConfig } from '@app/fetchclient/fetchClientConfig';
import { fetchClientExecute } from '@app/fetchclient/fetchClientExecute';

export interface QueryGpsSessionResponse extends FetchClientBaseResponse {
  data: {
    items: {
      duration: number;
      locationsList: {
        lat: number;
        lon: number;
        a: number;
      }[];
      totalDistance: number;
    }[];
  };
}

export const queryGpsSession = async (): Promise<QueryGpsSessionResponse> => {
  const endpointUrl = new URL(`${apiOrigin()}/map/user/najwer23@gmail.com`);
  return await fetchClientExecute<QueryGpsSessionResponse>(endpointUrl, fetchClientConfig({ method: 'GET' }));
};
