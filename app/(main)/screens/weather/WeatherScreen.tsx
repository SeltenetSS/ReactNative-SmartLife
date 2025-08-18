

import { Stack, useRouter } from 'expo-router';
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
} from 'react-native';
import { ArrowLeftIcon, MagnifyingGlassIcon, CalendarDaysIcon } from 'react-native-heroicons/outline';
import { MapPinIcon } from 'react-native-heroicons/solid';
import { debounce } from 'lodash';
import * as Progress from 'react-native-progress';
import { fetchLocations, fetchWeatherForecast } from '@/api/weather';
import { useSettings } from '../../../../contexts/SettingsContext';
import { strings } from '../../../../constants/strings';
import { theme } from './index';

export default function WeatherScreen() {
  const router = useRouter();
  const { language } = useSettings();
  const t = strings[language];

  const [showSearch, toggleSearch] = useState(false);
  const [locations, setLocations] = useState<any[]>([]);
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const handleLocation = (loc: any) => {
    setLocations([]);
    toggleSearch(false);
    setLoading(true);
    fetchWeatherForecast({ cityName: loc.name, days: 7 }).then((data) => {
      setWeather(data);
      setLoading(false);
    });
  };

  const handleSearch = (value: string) => {
    if (value.length > 2) {
      fetchLocations({ cityName: value }).then((data) => setLocations(data ?? []));
    }
  };

  const handleTextDebounce = useCallback(debounce(handleSearch, 1200), []);

  useEffect(() => {
    fetchWeatherForecast({ cityName: 'Baku', days: 7 }).then((data) => {
      setWeather(data);
      setLoading(false);
    });
  }, []);

  const current = weather?.current;
  const location = weather?.location;
  const forecast = weather?.forecast?.forecastday;

  return (
    <View style={{ flex: 1, backgroundColor: '#067272ff' }}>
      
      <Stack.Screen options={{ headerShown: false }} />

      
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeftIcon size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.header}>{t.drawerTitle}</Text>
      </View>


      <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: showSearch ? theme.bgWhite(0.2) : 'transparent',
            borderRadius: 50,
          }}
        >
          {showSearch && (
            <TextInput
              placeholder={t.searchCity}
              placeholderTextColor="lightgray"
              style={{ flex: 1, paddingLeft: 16, height: 40, color: 'white', fontSize: 16 }}
              onChangeText={handleTextDebounce}
            />
          )}
          <TouchableOpacity
            onPress={() => toggleSearch(!showSearch)}
            style={{
              backgroundColor: theme.bgWhite(0.3),
              borderRadius: 50,
              padding: 8,
              marginRight: 4,
            }}
          >
            <MagnifyingGlassIcon size={25} color="white" />
          </TouchableOpacity>
        </View>

        {locations.length > 0 && showSearch && (
          <ScrollView style={{ maxHeight: 200, backgroundColor: '#e2e8f0', borderRadius: 24 }}>
            {locations.map((loc, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleLocation(loc)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: 12,
                  borderBottomWidth: index + 1 !== locations.length ? 1 : 0,
                  borderBottomColor: '#9ca3af',
                }}
              >
                <MapPinIcon size={20} color="gray" />
                <Text style={{ marginLeft: 8 }}>{loc.name}, {loc.country}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>

      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Progress.CircleSnail thickness={10} size={140} color="#fff" />
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 16 }}>
          
          <View style={{ alignItems: 'center', marginBottom: 16 }}>
            <Text style={{ color: 'white', fontSize: 28, fontWeight: 'bold' }}>{location?.name}</Text>
            <Text style={{ color: '#d1d5db', fontSize: 18, marginBottom: 8 }}>{location?.country}</Text>
            {current?.condition?.icon && (
              <Image
                source={{ uri: "https:" + current.condition.icon }}
                style={{ width: 150, height: 150 }}
              />
            )}
            <Text style={{ color: 'white', fontSize: 60, fontWeight: 'bold' }}>{current?.temp_c}°</Text>
            <Text style={{ color: 'white', fontSize: 24, letterSpacing: 2 }}>{current?.condition?.text}</Text>
          </View>

      
          <View style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
              <CalendarDaysIcon size={22} color="white" />
              <Text style={{ color: 'white', fontSize: 16, marginLeft: 8 }}>{t.dailyForecast}</Text>
            </View>

            <ScrollView horizontal contentContainerStyle={{ paddingHorizontal: 15 }} showsHorizontalScrollIndicator={false}>
              {forecast?.map((item: any, index: number) => {
                const date = new Date(item.date);
                const dayName = date.toLocaleDateString(language === 'az' ? "az-AZ" : "en-US", { weekday: "long" });
                return (
                  <View
                    key={index}
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: 96,
                      borderRadius: 24,
                      paddingVertical: 12,
                      marginRight: 16,
                      backgroundColor: "rgba(75, 28, 28, 0.15)",
                    }}
                  >
                    <Image source={{ uri: "https:" + item.day.condition.icon }} style={{ width: 44, height: 44 }} />
                    <Text style={{ color: 'white' }}>{dayName}</Text>
                    <Text style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>{item.day.avgtemp_c}°</Text>
                  </View>
                );
              })}
            </ScrollView>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: '#067272ff',
    alignItems: 'center',
    position: 'relative',
  },
  header: { fontSize: 28, fontWeight: 'bold', color: 'white' },
  backButton: { position: 'absolute', left: 16, top: 50, padding: 8 },
});
