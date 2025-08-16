// import axios from 'axios'
// import {apiKey} from '../constants';

// const forecastEndpoint=params=>`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${params.cityName}&days=${params.days}1&aqi=no&alerts=no`;
// const locationsEndpoint=params=>`https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${params.cityName}`;

// const apiCall=async (endpoint)=>{
//     const options ={
//         method:'GET',
//         url:endpoint
//     }
//     try{
//         const response=await axios.request(options);
//         return response.data;
//     }
//     catch(err){
//         console.log('error: ',err);
//         return null;
//     }
// }

// export const fetchWeatherForecast =params=>{
    
//     return apiCall(forecastEndpoint(params));
// }

// export const fetchLocations =params=>{
    
//     return apiCall(forecastEndpoint(params));
// }

import axios, { AxiosRequestConfig } from "axios";
import { apiKey } from "../constants";

// Parametrlər üçün interface
interface ForecastParams {
  cityName: string;
  days: number;
}

interface LocationParams {
  cityName: string;
}

// Cavab üçün minimum interface (istəsən daha detallı edə bilərik)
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
// fetchLocations üçün tip
export interface LocationType {
  name: string;
  country: string;
}


// endpoint-lər
const forecastEndpoint = (params: ForecastParams): string =>
  `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${params.cityName}&days=${params.days}&aqi=no&alerts=no`;

const locationsEndpoint = (params: LocationParams): string =>
  `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${params.cityName}`;

// API çağırışı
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

// Forecast API
export const fetchWeatherForecast = (params: ForecastParams) => {
  return apiCall<WeatherResponse>(forecastEndpoint(params));
};

// // Location API
// export const fetchLocations = (params: LocationParams) => {
//   return apiCall<LocationResponse[]>(locationsEndpoint(params));
// };

export const fetchLocations = async (params: { cityName: string }): Promise<LocationType[]> => {
  const data = await apiCall<LocationResponse[]>(locationsEndpoint(params));

  // data null ola bilər, buna görə boş array qaytarırıq
  return data?.map((loc) => ({
    name: loc.name || "",
    country: loc.country || "",
  })) ?? [];
};
