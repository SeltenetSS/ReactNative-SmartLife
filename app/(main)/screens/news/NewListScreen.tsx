


import { Stack, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import moment from 'moment';
import { fetchNews, Article } from '../../../../api/news';
import { useSettings } from '../../../../contexts/SettingsContext';
import { Ionicons } from '@expo/vector-icons';
import { strings } from '../../../../constants/strings';

export default function NewsListScreen() {
  const [news, setNews] = useState<Article[]>([]);
  const router = useRouter();
  const { isDarkTheme, language } = useSettings();
  const t = strings[language];

  useEffect(() => {
    fetchNews().then(setNews);
  }, []);

  const dynamicColors = {
    background: isDarkTheme ? "#121212" : "#fff",
    cardBackground: isDarkTheme ? "#1E293B" : "#f9f9f9",
    text: isDarkTheme ? "#fff" : "#000",
    secondaryText: isDarkTheme ? "#94A3B8" : "#555",
    icon: isDarkTheme ? "#fff" : "#000",
  };

  const renderItem = ({ item }: { item: Article }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: dynamicColors.cardBackground }]}
      onPress={() =>
        router.push({
          pathname: "/(main)/screens/news/NewDetailScreen",
          params: { article: JSON.stringify(item), fromList: 'true' },
        })
      }
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.cardContent}>
        <Text style={[styles.title, { color: dynamicColors.text }]} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={[styles.date, { color: dynamicColors.secondaryText }]}>
          {moment(item.publishedAt).format("LLL")}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: dynamicColors.background }]}>
      
     
      <Stack.Screen
        options={{
          title: t.news,
          headerBackVisible: false,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color={dynamicColors.icon} />
            </TouchableOpacity>
          ),
        }}
      />

      <FlatList
        data={news}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ paddingBottom: 20, paddingHorizontal: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: {
    borderRadius: 12,
    marginVertical: 8,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  image: { width: "100%", height: 200 },
  cardContent: { padding: 10 },
  title: { fontSize: 16, fontWeight: "bold" },
  date: { fontSize: 12, marginTop: 5 },
});
