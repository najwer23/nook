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
    nextCursor: string | null;
  };
}

export const queryGpsSession = async (cursor: string | null): Promise<QueryGpsSessionResponse> => {
  const endpointUrl = new URL(`${apiOrigin()}/map/user/najwer23@gmail.com`);
  endpointUrl.searchParams.set('limit', '1');
  if (cursor) endpointUrl.searchParams.set('cursor', cursor);

  return await fetchClientExecute<QueryGpsSessionResponse>(endpointUrl, fetchClientConfig({ method: 'GET' }));
};

// ts
// export const queryGpsSession = async (): Promise<QueryGpsSessionResponse> => {
//   const endpointUrl = new URL(`${apiOrigin()}/map/user/najwer23@gmail.com`);
//   endpointUrl.searchParams.set('limit', '1');

//   return await fetchClientExecute<QueryGpsSessionResponse>(endpointUrl, fetchClientConfig({ method: 'GET' }));
// };

// ts
// const {
//   result: resultQueryGpsSession,
//   isLoading: isLoadingQueryGpsSession,
//   isError: isErrorQueryGpsSession,
// } = useImmediateThrottledQuery<QueryGpsSessionResponse>({
//   queryKey: ['queryGpsSession', 'latest'],
//   queryFn: () => queryGpsSession(),
//   staleTime: 0,
//   gcTime: 0,
//   retry: 0,
//   enabled: true,
// });
