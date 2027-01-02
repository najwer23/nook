export const sumByYear = (
  items: {
    path: string;
    data: Record<string, number>[];
  }[] = [],
) =>
  items.reduce<Record<string, number>>((acc, item) => {
    for (const entry of item.data ?? []) {
      for (const [date, value] of Object.entries(entry)) {
        const year = date.slice(0, 4);
        acc[year] = (acc[year] ?? 0) + value;
      }
    }
    return acc;
  }, {});

export const sumByDate = (
  items: {
    path: string;
    data: Record<string, number>[];
  }[] = [],
) =>
  items.reduce<Record<string, number>>((acc, item) => {
    for (const entry of item.data ?? []) {
      for (const [date, value] of Object.entries(entry)) {
        acc[date] = (acc[date] ?? 0) + value;
      }
    }
    return acc;
  }, {});

export const sortByDate = (totals: Record<string, number>) =>
  Object.entries(totals).sort(([a], [b]) => a.localeCompare(b));

/** Adds a 0 entry for every day of the year that has no hits. Dates are YYYY-MM-DD. */
export const fillMissingDates = (data: [string, number][], year: string): [string, number][] => {
  const counts = new Map(data.map(([date, views]) => [date.slice(0, 10), views]));

  const now = new Date();
  const currentYear = String(now.getFullYear());
  const today = [currentYear, String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join(
    '-',
  );

  // past year: up to Dec 31, current year: up to today (or the latest hit, if later)
  const lastHit = data.at(-1)?.[0].slice(0, 10) ?? '';
  const end = year !== currentYear ? `${year}-12-31` : lastHit > today ? lastHit : today;

  const result: [string, number][] = [];

  for (let day = new Date(`${year}-01-01T00:00:00Z`); ; day.setUTCDate(day.getUTCDate() + 1)) {
    const key = day.toISOString().slice(0, 10);
    if (key > end) break;
    result.push([key, counts.get(key) ?? 0]);
  }

  return result;
};
