import { atom } from "nanostores";
import axios from "axios";
import { WeatherNow } from "@/types/today-weather";

export const weatherData = atom<WeatherNow | null>(null);
export const isLoading = atom<boolean>(false);
export const error = atom<string | null>(null);

const API_KEY = process.env.NEXT_PUBLIC_ACCUWEATHER_API_KEY;

const BASE_URL = "https://dataservice.accuweather.com/currentconditions/v1/";


export async function fetchWeather(locationKey: number | string) {
  isLoading.set(true);
  error.set(null);

  try {
    const res = await axios.get(`${BASE_URL}/${locationKey}`, {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    if (res.status === 200) {
        console.log(res.data)
        weatherData.set(res.data);
    }

    
  } catch (err: any) {
    error.set(err.message);
  } finally {
    isLoading.set(false);
  }
}
