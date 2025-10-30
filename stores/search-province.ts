import { atom } from "nanostores";
import axios from "axios";
import { fetchWeather } from "./weather-store";
export const $province = atom<string>("Siracha");
export const $provinceName = atom<string>("");
export const $provinceKey = atom<string>("");
export const $isLoading = atom<boolean>(false);
export const $error = atom<string | null>(null);

const API_KEY = process.env.NEXT_PUBLIC_ACCUWEATHER_API_KEY; 
const BASE_URL = "https://dataservice.accuweather.com/locations/v1/cities/search";

export async function SearchProvince() {
  $isLoading.set(true);
  $error.set(null);

  const location = $province.get();
  if (!location) {
    $error.set("Please enter a location.");
    $isLoading.set(false);
  }

  try {
    const res = await axios.get(BASE_URL, {
      params: {
        apikey: API_KEY,
        q: location,
      }
    });
    if (res.data && res.data.length > 0) {
      $provinceKey.set(res.data[0].Key);
      $provinceName.set(res.data[0].LocalizedName);
    } else {
      $error.set("Location not found.");
      $provinceKey.set("");
    }
    
  } catch (err: any) {
    $error.set(err.message || "An error occurred.");
  } finally {
    fetchWeather($provinceKey.get());
    $isLoading.set(false);
  }
}