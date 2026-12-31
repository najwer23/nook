export const formatMsToHHMM = (ms: number): string => {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const hh = hours.toString().padStart(2, '0') + 'h';
  const mm = minutes.toString().padStart(2, '0') + 'm';
  const ss = seconds.toString().padStart(2, '0') + 's';

  return `${hh} ${mm} ${ss}`;
};
