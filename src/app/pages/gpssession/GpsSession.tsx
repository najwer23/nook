import { useDocumentTitle } from '@app/hooks/useDocumentTitle';
import { useImmediateThrottledQuery } from '@app/hooks/useImmediateThrottledQuery';
import L from 'leaflet';
import { Grid } from 'najwer23morsels/lib/Grid';
import { LoaderDots } from 'najwer23morsels/lib/LoaderDots';
import { TextBox } from 'najwer23morsels/lib/TextBox';
import { Typography } from 'najwer23morsels/lib/Typography';
import { AttributionControl, CircleMarker, MapContainer, Polyline, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import styles from './GpsSession.module.css';
import { type QueryGpsSessionResponse, queryGpsSession } from './GpsSession.query';
import { formatMsToHHMM } from './GpsSession.utils';

interface Props {}

export const GpsSession: React.FC<Props> = ({}) => {
  useDocumentTitle(`Gps Session | ${import.meta.env.VITE_ANALYTICS_APP_NAME}`);

  const {
    result: resultQueryGpsSession,
    isLoading: isLoadingQueryGpsSession,
    isError: isErrorQueryGpsSession,
  } = useImmediateThrottledQuery<QueryGpsSessionResponse>({
    queryKey: ['queryGpsSession', 'queryGpsSession'],
    queryFn: () => queryGpsSession(),
    staleTime: 0,
    gcTime: 0,
    retry: 0,
    enabled: true,
  });

  return (
    <Grid layout="container" widthMax={'100%'} padding="0">
      <Grid layout="container" widthMax="900px" margin="0 0 30px 0">
        <Typography variant="display" style={{ margin: 0 }}>
          Gps Session
        </Typography>

        <Typography variant="caption">Tracker's data</Typography>
      </Grid>

      {isLoadingQueryGpsSession && <LoaderDots />}

      {!isLoadingQueryGpsSession && isErrorQueryGpsSession && (
        <TextBox tag="p" desktopSize={16} mobileSize={16} fontWeight={500}>
          No results
        </TextBox>
      )}

      {!isLoadingQueryGpsSession && !isErrorQueryGpsSession && (
        <>
          {resultQueryGpsSession?.data.items.map((v, i) => (
            <Grid key={`tracker-item-${i}`} widthMax={1400} layout="container" padding="10px 0 50px 0" margin="auto">
              <div className={styles.mapContainerWrapper}>
                <MapContainer
                  center={[v.locationsList[0].lat, v.locationsList[0].lon]}
                  zoom={16}
                  scrollWheelZoom={false}
                  style={{ height: '518px' }}
                  closePopupOnClick={false}
                  attributionControl={false}
                >
                  <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key=cb1_2e54_1_f2da3b477a787ddc0d5212ae"
                    className={styles.mapContainerWrapper}
                    attribution='&copy; <a href="https://leafletjs.com" title="A JavaScript library for interactive maps">Leaflet</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy; <a href="https://carto.com/attributions">CARTO</a>'
                  />
                  <AttributionControl prefix={false} position="bottomright" />
                  <Polyline
                    positions={v.locationsList.map((x) => [x.lat, x.lon])}
                    pathOptions={{ color: '#FB8C00', weight: 3 }}
                    renderer={L.canvas()}
                  />
                  {v.locationsList.length > 0 && (
                    <CircleMarker
                      center={[v.locationsList[0].lat, v.locationsList[0].lon]}
                      radius={8}
                      pathOptions={{ color: '#D32F2F', fillColor: '#D32F2F', fillOpacity: 1, weight: 2 }}
                    />
                  )}
                  {v.locationsList.length > 1 && (
                    <CircleMarker
                      center={[
                        v.locationsList[v.locationsList.length - 1].lat,
                        v.locationsList[v.locationsList.length - 1].lon,
                      ]}
                      radius={8}
                      pathOptions={{ color: '#228B22', fillColor: '#228B22', fillOpacity: 1, weight: 2 }}
                    />
                  )}
                </MapContainer>
              </div>
              <div>
                <Grid layout="container">
                  <div>
                    <TextBox tag="p" mobileSize={16} desktopSize={16} margin={'5px 0 0'}>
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
              </div>
            </Grid>
          ))}
        </>
      )}
    </Grid>
  );
};
