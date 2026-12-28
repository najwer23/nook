import { apiOrigin } from '@app/api/apiOrigin';
import type { FetchClientBaseResponse } from '@app/fetchclient/FetchClient.types';
import { fetchClientConfig } from '@app/fetchclient/fetchClientConfig';
import { fetchClientExecute } from '@app/fetchclient/fetchClientExecute';

export interface QueryStatsWorkoutResponse extends FetchClientBaseResponse {
  data: {
    repsMax: string;
    level: string;
    workoutName: string;
    reps: {
      date: string;
      kind: string;
      reps: string;
    }[];
  };
}

export type QueryStatsWorkoutPayload = {
  workoutName: string;
  year: string;
};

export const queryStatsWorkout = (payload: QueryStatsWorkoutPayload): Promise<QueryStatsWorkoutResponse> => {
  const endpointUrl = new URL(`${apiOrigin()}/calisthenics/ex/stats`);

  return fetchClientExecute<QueryStatsWorkoutResponse>(
    endpointUrl,
    fetchClientConfig({
      method: 'POST',
      body: payload,
    }),
  );
};
