import { apiOrigin } from '@app/api/apiOrigin';
import type { FetchClientBaseResponse } from '@app/fetchclient/FetchClient.types';
import { fetchClientConfig } from '@app/fetchclient/fetchClientConfig';
import { fetchClientExecute } from '@app/fetchclient/fetchClientExecute';

export interface Song {
  id: number;
  name: string;
  url: string;
  author: string;
  licence: string;
}

export type QueryPlaylistResponse = FetchClientBaseResponse & {
  data: {
    audios: Song[];
  };
};

export const queryPlaylist = (navigationType: 'in' | 'home'): Promise<QueryPlaylistResponse> => {
  let endpointUrl = new URL(`${apiOrigin()}/audio/free/playlist`);

  if (navigationType == 'in') {
    endpointUrl = new URL(`${apiOrigin()}/audio/premium/playlist`);
  }

  return fetchClientExecute<QueryPlaylistResponse>(
    endpointUrl,
    fetchClientConfig({
      method: 'GET',
    }),
  );
};
