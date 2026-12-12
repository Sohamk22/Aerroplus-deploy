const series = [146, 176, 228, 283, 163, 185, 212] as const;

export const DELHI_SAMPLE = {
  city: 'Delhi',
  aqi: series[0],
  category: 'Unhealthy for sensitive groups',
  pollutant: 'PM2.5',
  series,
} as const;

export const DELHI_LIVE_URL = 'https://aqi.delhi.gov.in/live';
export const AQI_GUIDE_URL = 'https://www.airnow.gov/aqi/aqi-basics/';
export const CAQM_URL = 'https://caqm.nic.in/';
