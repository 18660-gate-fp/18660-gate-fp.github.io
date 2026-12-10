import type { NextConfig } from 'next';

function formatYearMonthUTC(date: Date) {
  const year = date.getUTCFullYear();
  const month = date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
  return `${month} ${year}`;
}

const now = new Date();
const buildDate = formatYearMonthUTC(now);
const buildYear = String(now.getUTCFullYear());

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BUILD_DATE: buildDate,
    NEXT_PUBLIC_BUILD_YEAR: buildYear,
  },
};

export default nextConfig;
