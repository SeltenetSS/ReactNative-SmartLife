import axios, { AxiosRequestConfig } from "axios";
import { apiKey } from "../constants";


interface ForecastParams {
  cityName: string;
  days: number;
}

interface LocationParams {
  cityName: string;
}


interface WeatherResponse {
  location?: any;
  current?: any;
  forecast?: any;
}

interface LocationResponse {
  id?: number;
  name?: string;
  country?: string;
  region?: string;
}

export interface LocationType {
  name: string;
  country: string;
}


const forecastEndpoint = (params: ForecastParams): string =>
  `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${params.cityName}&days=${params.days}&aqi=no&alerts=no`;

const locationsEndpoint = (params: LocationParams): string =>
  `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${params.cityName}`;


const apiCall = async <T>(endpoint: string): Promise<T | null> => {
  const options: AxiosRequestConfig = {
    method: "GET",
    url: endpoint,
  };

  try {
    const response = await axios.request<T>(options);
    return response.data;
  } catch (err) {
    console.log("error: ", err);
    return null;
  }
};

export const fetchWeatherForecast = (params: ForecastParams) => {
  return apiCall<WeatherResponse>(forecastEndpoint(params));
};



export const fetchLocations = async (params: { cityName: string }): Promise<LocationType[]> => {
  const data = await apiCall<LocationResponse[]>(locationsEndpoint(params));

  return data?.map((loc) => ({
    name: loc.name || "",
    country: loc.country || "",
  })) ?? [];
};
