import { atom } from "nanostores";
import { MockWeather } from "@/types/mock-weather";
export const mockWeather = atom<MockWeather | null>(null);
const weatherData = {
    current: {
      temp: 32,
      condition: 'Partly Cloudy',
      icon: 'cloud',
      feelsLike: 36,
      humidity: 65,
      windSpeed: 12,
      visibility: 10,
      pressure: 1012,
      uvIndex: 8,
      pm25: 45,
      aqi: 85
    },
    hourly: [
      { time: '9 AM', temp: 28, icon: 'sun', uv: 4, pm25: 38 },
      { time: '12 PM', temp: 32, icon: 'cloud', uv: 8, pm25: 45 },
      { time: '3 PM', temp: 33, icon: 'cloud', uv: 7, pm25: 52 },
      { time: '6 PM', temp: 30, icon: 'cloud', uv: 3, pm25: 48 },
      { time: '9 PM', temp: 27, icon: 'cloud', uv: 0, pm25: 42 }
    ],
    uvChart: [
      { time: '6 AM', uv: 0 },
      { time: '8 AM', uv: 3 },
      { time: '10 AM', uv: 6 },
      { time: '12 PM', uv: 8 },
      { time: '2 PM', uv: 8 },
      { time: '4 PM', uv: 5 },
      { time: '6 PM', uv: 2 },
      { time: '8 PM', uv: 0 }
    ],
    tempChart: [
      { time: '6 AM', temp: 24 },
      { time: '8 AM', temp: 26 },
      { time: '10 AM', temp: 29 },
      { time: '12 PM', temp: 32 },
      { time: '2 PM', temp: 33 },
      { time: '4 PM', temp: 31 },
      { time: '6 PM', temp: 28 },
      { time: '8 PM', temp: 27 }
    ],
    pm25Chart: [
      { time: '6 AM', pm25: 35 },
      { time: '8 AM', pm25: 42 },
      { time: '10 AM', pm25: 38 },
      { time: '12 PM', pm25: 45 },
      { time: '2 PM', pm25: 52 },
      { time: '4 PM', pm25: 48 },
      { time: '6 PM', pm25: 44 },
      { time: '8 PM', pm25: 40 }
    ],
    weekly: [
      { day: 'Mon', high: 33, low: 26, condition: 'Sunny', icon: 'sun', pm25: 42 },
      { day: 'Tue', high: 32, low: 25, condition: 'Cloudy', icon: 'cloud', pm25: 38 },
      { day: 'Wed', high: 30, low: 24, condition: 'Rainy', icon: 'rain', pm25: 28 },
      { day: 'Thu', high: 31, low: 25, condition: 'Cloudy', icon: 'cloud', pm25: 35 },
      { day: 'Fri', high: 33, low: 26, condition: 'Sunny', icon: 'sun', pm25: 45 },
      { day: 'Sat', high: 32, low: 25, condition: 'Partly Cloudy', icon: 'cloud', pm25: 40 },
      { day: 'Sun', high: 31, low: 24, condition: 'Cloudy', icon: 'cloud', pm25: 36 }
    ]
  };

  mockWeather.set(weatherData)