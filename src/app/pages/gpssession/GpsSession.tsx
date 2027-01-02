import { useDocumentTitle } from '@app/hooks/useDocumentTitle';
import { useInfiniteQuery } from '@tanstack/react-query';
import L from 'leaflet';
import { Grid } from 'najwer23morsels/lib/Grid';
import { LoaderDots } from 'najwer23morsels/lib/LoaderDots';
import { TextBox } from 'najwer23morsels/lib/TextBox';
import { Typography } from 'najwer23morsels/lib/Typography';
import { useEffect } from 'react';
import { AttributionControl, CircleMarker, MapContainer, Polyline, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Button } from 'najwer23morsels/lib/Button';
import styles from './GpsSession.module.css';
import { queryGpsSession } from './GpsSession.query';
import { formatMsToHHMM } from './GpsSession.utils';

interface MapFitBoundsProps {
  positions: [number, number][];
}

const MapFitBounds: React.FC<MapFitBoundsProps> = ({ positions }) => {
  const map = useMap();

  useEffect(() => {
    if (positions.length === 0) return;

    map.fitBounds(L.latLngBounds(positions), {
      padding: [30, 30],
      maxZoom: 16,
    });

    const container = map.getContainer();

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({
        pan: false,
        debounceMoveend: true,
      });
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
    };
  }, [map, positions]);

  return null;
};

export const GpsSession: React.FC = () => {
  useDocumentTitle(`Gps Session | ${import.meta.env.VITE_ANALYTICS_APP_NAME}`);

  const {
    data: resultQueryGpsSession,
    isLoading: isLoadingQueryGpsSession,
    isError: isErrorQueryGpsSession,
    hasNextPage: hasNextPageQueryGpsSession,
    fetchNextPage: fetchNextPageQueryGpsSession,
    isFetchingNextPage: isFetchingNextPageQueryGpsSession,
    isFetchNextPageError: isFetchNextPageErrorQueryGpsSession,
  } = useInfiniteQuery({
    queryKey: ['queryGpsSession'],
    queryFn: ({ pageParam }) => queryGpsSession(pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.data.nextCursor ?? undefined,
    staleTime: 0,
    gcTime: 0,
    retry: 0,
    refetchOnWindowFocus: false,
  });

  const items = resultQueryGpsSession?.pages.flatMap((page) => page.data.items) ?? [];

  return (
    <Grid layout="container" widthMax="100%" padding="0">
      <Grid layout="container" widthMax="900px" margin="0 0 30px 0">
        <Typography variant="display" style={{ margin: 0 }}>
          Gps Session
        </Typography>

        <Typography variant="caption">Tracker's data</Typography>
      </Grid>

      {isLoadingQueryGpsSession && <LoaderDots />}

      {!isLoadingQueryGpsSession &&
        items.length === 0 &&
        (isErrorQueryGpsSession || (resultQueryGpsSession && !hasNextPageQueryGpsSession)) && (
          <TextBox tag="p" desktopSize={16} mobileSize={16} fontWeight={500}>
            No results
          </TextBox>
        )}

      {items.map((v, i) => {
        const positions = v.locationsList.map((x): [number, number] => [x.lat, x.lon]);

        if (positions.length === 0) return null;

        return (
          <Grid key={`tracker-item-${i}`} widthMax={1400} layout="container" padding="10px 0 50px 0" margin="auto">
            <div className={styles.mapContainerWrapper}>
              <MapContainer
                center={positions[0]}
                zoom={16}
                scrollWheelZoom={false}
                style={{ height: '518px' }}
                closePopupOnClick={false}
                attributionControl={false}
              >
                <MapFitBounds positions={positions} />

                <TileLayer
                  url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key=cb1_2e54_1_f2da3b477a787ddc0d5212ae"
                  className={styles.mapContainerWrapper}
                  attribution='&copy; <a href="https://leafletjs.com" title="A JavaScript library for interactive maps">Leaflet</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy; <a href="https://carto.com/attributions">CARTO</a>'
                />

                <AttributionControl prefix={false} position="bottomright" />

                <Polyline positions={positions} pathOptions={{ color: '#FB8C00', weight: 3 }} renderer={L.canvas()} />

                <CircleMarker
                  center={positions[0]}
                  radius={8}
                  pathOptions={{
                    color: '#228B22',
                    fillColor: '#228B22',
                    fillOpacity: 1,
                    weight: 2,
                  }}
                />

                {positions.length > 1 && (
                  <CircleMarker
                    center={positions[positions.length - 1]}
                    radius={8}
                    pathOptions={{
                      color: '#D32F2F',
                      fillColor: '#D32F2F',
                      fillOpacity: 1,
                      weight: 2,
                    }}
                  />
                )}
              </MapContainer>
            </div>

            <Grid layout="container">
              <div>
                <TextBox tag="p" mobileSize={16} desktopSize={16} margin="5px 0 0">
                  Distance: <b>{(v.totalDistance / 1000).toFixed(3)} km</b>
                </TextBox>
              </div>

              <div>
                <TextBox tag="p" mobileSize={16} desktopSize={16}>
                  Duration: <b>{formatMsToHHMM(v.duration)}</b>
                </TextBox>
              </div>

              <div>
                <TextBox tag="p" mobileSize={16} desktopSize={16}>
                  Avg. speed <b>{((v.totalDistance / (v.duration / 1000)) * 3.6).toFixed(2) + ' km/h'}</b>
                </TextBox>
              </div>

              <div>
                <TextBox tag="p" mobileSize={16} desktopSize={16}>
                  Burgers burned: <b>{((3.3 * 100 * (v.duration / 1000) * 3.5) / (200 * 60) / 655).toFixed(3)}</b>
                </TextBox>
              </div>
            </Grid>
          </Grid>
        );
      })}

      {isFetchingNextPageQueryGpsSession && (
        <Grid layout="container" minHeight={'50px'}>
          <LoaderDots />
        </Grid>
      )}

      {hasNextPageQueryGpsSession && !isFetchingNextPageQueryGpsSession && (
        <>
          {isFetchNextPageErrorQueryGpsSession && (
            <TextBox tag="p" desktopSize={16} mobileSize={16}>
              Couldn't load more sessions. Try again.
            </TextBox>
          )}

          <Button variant="secondary" onClick={() => fetchNextPageQueryGpsSession()}>
            <TextBox mobileSize={16} desktopSize={16} color="inherit">
              Load more sessions
            </TextBox>
          </Button>
        </>
      )}
    </Grid>
  );
};
