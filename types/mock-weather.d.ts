export interface MockWeather {
  current: CurrentWeather;
  hourly: HourlyWeather[];
  uvChart: UVChartPoint[];
  tempChart: TempChartPoint[];
  pm25Chart: PM25ChartPoint[];
  weekly: WeeklyForecast[];
}

export interface CurrentWeather {
  temp: number;
  condition: string;
  icon: string;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  visibility: number;
  pressure: number;
  uvIndex: number;
  pm25: number;
  aqi: number;
}

export interface HourlyWeather {
  time: string;
  temp: number;
  icon: string;
  uv: number;
  pm25: number;
}

export interface UVChartPoint {
  time: string;
  uv: number;
}

export interface TempChartPoint {
  time: string;
  temp: number;
}

export interface PM25ChartPoint {
  time: string;
  pm25: number;
}

export interface WeeklyForecast {
  day: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  pm25: number;
}
