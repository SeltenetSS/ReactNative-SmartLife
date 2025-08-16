

import React, { useCallback, useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  StyleSheet,
  ScrollView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { CalendarDaysIcon, MagnifyingGlassIcon } from "react-native-heroicons/outline";
import { MapPinIcon } from "react-native-heroicons/solid";
import { debounce } from "lodash";
import * as Progress from "react-native-progress";
import { fetchLocations, fetchWeatherForecast } from "@/api/weather";
import { theme } from "../theme";

// --- Types ---
type LocationType = {
  name: string;
  country: string;
};

type Weather = {
  current?: {
    temp_c: number;
    condition?: {
      text: string;
      icon: string;
    };
    wind_kph?: number;
    humidity?: number;
  };
  location?: {
    name: string;
    country: string;
  };
  forecast?: {
    forecastday: {
      date: string;
      day: {
        avgtemp_c: number;
        condition: {
          text: string;
          icon: string;
        };
      };
      astro?: {
        sunrise?: string;
      };
    }[];
  };
};

export default function WeatherScreen() {
  const [showSearch, toggleSearch] = useState<boolean>(false);
  const [locations, setLocations] = useState<LocationType[]>([]);
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // --- Fetch weather for a selected location ---
  const handleLocation = (loc: LocationType) => {
    setLocations([]);
    toggleSearch(false);
    setLoading(true);
    fetchWeatherForecast({ cityName: loc.name, days: 7 }).then((data) => {
      setWeather(data);
      setLoading(false);
    });
  };

  // --- Search for locations ---
  const handleSearch = (value: string) => {
    if (value.length > 2) {
      fetchLocations({ cityName: value }).then((data) => {
        setLocations(data ?? []);
      });
    }
  };

  const handleTextDebounce = useCallback(debounce(handleSearch, 1200), []);

  // --- Fetch default weather data ---
  useEffect(() => {
    const fetchMyWeatherData = async () => {
      const cityName = "Baku";
      fetchWeatherForecast({ cityName, days: 7 }).then((data) => {
        setWeather(data);
        setLoading(false);
      });
    };
    fetchMyWeatherData();
  }, []);

  const { current, location } = weather ?? {};

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="light" />

      {/* Background Image */}
      <Image
        source={require("../../../../assets/images/bg3.jpg")}
        style={{ ...StyleSheet.absoluteFillObject, resizeMode: "cover" }}
        blurRadius={70}
      />

      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Progress.CircleSnail thickness={10} size={140} color="#0bb3b2" />
        </View>
      ) : (
        <SafeAreaView style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            {/* --- Search Bar --- */}
            <View style={{ height: 60, paddingHorizontal: 16, position: "relative", zIndex: 50 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  borderRadius: 50,
                  backgroundColor: showSearch ? theme.bgWhite(0.2) : "transparent",
                }}
              >
                {showSearch && (
                  <TextInput
                    onChangeText={handleTextDebounce}
                    placeholder="Search city"
                    placeholderTextColor="lightgray"
                    style={{
                      flex: 1,
                      paddingLeft: 16,
                      height: 40,
                      color: "white",
                      fontSize: 16,
                    }}
                  />
                )}
                <TouchableOpacity
                  onPress={() => toggleSearch(!showSearch)}
                  style={{
                    backgroundColor: theme.bgWhite(0.3),
                    borderRadius: 50,
                    padding: 8,
                    marginLeft: 4,
                  }}
                >
                  <MagnifyingGlassIcon size={25} color="white" />
                </TouchableOpacity>
              </View>

              {/* Search results */}
              {locations.length > 0 && showSearch && (
                <View
                  style={{
                    position: "absolute",
                    top: 50,
                    width: "100%",
                    backgroundColor: "#e2e8f0",
                    borderRadius: 24,
                  }}
                >
                  {locations.map((loc, index) => {
                    const showBorder = index + 1 !== locations.length;
                    return (
                      <TouchableOpacity
                        key={index}
                        onPress={() => handleLocation(loc)}
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          paddingVertical: 8,
                          paddingHorizontal: 12,
                          borderBottomWidth: showBorder ? 1 : 0,
                          borderBottomColor: "#9ca3af",
                        }}
                      >
                        <MapPinIcon size={20} color="gray" />
                        <Text style={{ color: "black", fontSize: 16, marginLeft: 8 }}>
                          {loc.name}, {loc.country}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}
            </View>

            {/* --- Weather Info --- */}
            <View style={{ flex: 1, marginHorizontal: 16, justifyContent: "space-around", marginBottom: 8 }}>
              <Text style={{ color: "white", fontSize: 28, fontWeight: "bold", textAlign: "center" }}>
                {location?.name}
              </Text>
              <Text style={{ color: "#d1d5db", fontSize: 18, textAlign: "center" }}>{location?.country}</Text>

              {/* Weather icon */}
              <View style={{ flexDirection: "row", justifyContent: "center", marginVertical: 8 }}>
                {current?.condition?.icon && (
                  <Image source={{ uri: "https:" + current.condition.icon }} style={{ width: 208, height: 208 }} />
                )}
              </View>

              {/* Temperature */}
              <View style={{ alignItems: "center", marginBottom: 16 }}>
                <Text style={{ color: "white", fontSize: 60, fontWeight: "bold" }}>{current?.temp_c}°</Text>
                <Text style={{ color: "white", fontSize: 24, letterSpacing: 2 }}>{current?.condition?.text}</Text>
              </View>

              {/* Wind / Humidity / Sunrise */}
              <View style={{ flexDirection: "row", justifyContent: "space-between", marginHorizontal: 16 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <Image source={require("../../../../assets/images/wind.png")} style={{ width: 24, height: 24 }} />
                  <Text style={{ color: "white", fontWeight: "600" }}>{current?.wind_kph} km/h</Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <Image source={require("../../../../assets/images/wind.png")} style={{ width: 24, height: 24 }} />
                  <Text style={{ color: "white", fontWeight: "600" }}>{current?.humidity}%</Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <Image source={require("../../../../assets/images/wind.png")} style={{ width: 24, height: 24 }} />
                  <Text style={{ color: "white", fontWeight: "600" }}>
                    {weather?.forecast?.forecastday[0]?.astro?.sunrise}
                  </Text>
                </View>
              </View>

              {/* Daily Forecast */}
              <View style={{ marginBottom: 16 }}>
                <View style={{ flexDirection: "row", alignItems: "center", marginHorizontal: 20, marginBottom: 8 }}>
                  <CalendarDaysIcon size={22} color="white" />
                  <Text style={{ color: "white", fontSize: 16, marginLeft: 8 }}>Daily forecast</Text>
                </View>

                <ScrollView horizontal contentContainerStyle={{ paddingHorizontal: 15 }} showsHorizontalScrollIndicator={false}>
                  {weather?.forecast?.forecastday?.map((item, index) => {
                    const date = new Date(item.date);
                    const dayName = date.toLocaleDateString("en-US", { weekday: "long" });

                    return (
                      <View
                        key={index}
                        style={{
                          justifyContent: "center",
                          alignItems: "center",
                          width: 96,
                          borderRadius: 24,
                          paddingVertical: 12,
                          marginRight: 16,
                          backgroundColor: "rgba(255,255,255,0.15)",
                        }}
                      >
                        <Image source={{ uri: "https:" + item.day.condition.icon }} style={{ width: 44, height: 44 }} />
                        <Text style={{ color: "white" }}>{dayName}</Text>
                        <Text style={{ color: "white", fontSize: 18, fontWeight: "600" }}>{item.day.avgtemp_c}°</Text>
                      </View>
                    );
                  })}
                </ScrollView>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      )}
    </View>
  );
}
