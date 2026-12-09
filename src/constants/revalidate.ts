export const REVALIDATE = {
  ONE_SECOND: 1000,
  FIVE_MINUTES: 1000 * 60 * 5,
  TEN_MINUTES: 1000 * 60 * 10,
  ONE_HOUR: 1000 * 60 * 60,
};

export const REVALIDATE_SECONDS = {
  ONE_HOUR: 60 * 60,
  FOUR_HOURS: 60 * 60 * 4,
  ONE_DAY: 60 * 60 * 24,
} as const;
