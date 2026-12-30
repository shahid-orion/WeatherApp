export type WeatherIconName =
  | 'sun'
  | 'cloud-sun'
  | 'cloud'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunder'

export interface WeatherCodeInfo {
  icon: WeatherIconName
  label: string
}

export const DEFAULT_WEATHER_INFO: WeatherCodeInfo = {
  icon: 'cloud-sun',
  label: 'Unknown',
}

const weatherCodeToString: {
  [key: number]: WeatherCodeInfo
} = {
  0: { icon: 'sun', label: 'Clear Sky' },
  1: { icon: 'cloud-sun', label: 'Mainly Clear' },
  2: { icon: 'cloud-sun', label: 'Partly Cloudy' },
  3: { icon: 'cloud', label: 'Overcast' },
  45: { icon: 'fog', label: 'Foggy' },
  48: { icon: 'fog', label: 'Depositing rime fog' },
  51: { icon: 'drizzle', label: 'Light Drizzle' },
  53: { icon: 'drizzle', label: 'Moderate Drizzle' },
  55: { icon: 'drizzle', label: 'Dense Drizzle' },
  56: { icon: 'drizzle', label: 'Freezing Drizzle' },
  57: { icon: 'drizzle', label: 'Dense Freezing Drizzle' },
  61: { icon: 'rain', label: 'Slight Rain' },
  63: { icon: 'rain', label: 'Moderate Rain' },
  65: { icon: 'rain', label: 'Heavy Rain' },
  66: { icon: 'rain', label: 'Freezing Rain' },
  67: { icon: 'rain', label: 'Heavy Freezing Rain' },
  71: { icon: 'snow', label: 'Slight Snow' },
  73: { icon: 'snow', label: 'Moderate Snow' },
  75: { icon: 'snow', label: 'Heavy Snow' },
  77: { icon: 'snow', label: 'Snow Grains' },
  80: { icon: 'rain', label: 'Slight Rain Showers' },
  81: { icon: 'rain', label: 'Moderate Rain Showers' },
  82: { icon: 'rain', label: 'Violent Rain Showers' },
  85: { icon: 'snow', label: 'Slight Snow Showers' },
  86: { icon: 'snow', label: 'Heavy Snow Showers' },
  95: { icon: 'thunder', label: 'Thunderstorm' },
  96: { icon: 'thunder', label: 'Thunderstorm with Slight Hail' },
  99: { icon: 'thunder', label: 'Thunderstorm with Heavy Hail' },
}

export function getWeatherInfo(code: number): WeatherCodeInfo {
  return weatherCodeToString[code] ?? DEFAULT_WEATHER_INFO
}

export default weatherCodeToString
