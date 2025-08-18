import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, Linking } from "react-native";
import { Stack, useRouter, useLocalSearchParams } from "expo-router";
import moment from "moment";
import { useSettings } from "../../../../contexts/SettingsContext";
import { Ionicons } from "@expo/vector-icons";
import { strings } from "../../../../constants/strings";

export default function NewsDetailScreen() {
  const { article } = useLocalSearchParams();
  const news = JSON.parse(article as string);
  const router = useRouter();
  const { isDarkTheme, language } = useSettings();
  const t = strings[language];

  const params = useLocalSearchParams();
  const fromList = params.fromList === 'true';

  const dynamicColors = {
    background: isDarkTheme ? "#121212" : "#fff",
    text: isDarkTheme ? "#fff" : "#000",
    secondaryText: isDarkTheme ? "#94A3B8" : "#555",
    link: isDarkTheme ? "#3B82F6" : "blue",
    icon: isDarkTheme ? "#fff" : "#000",
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: dynamicColors.background }]}>
      
     
      <Stack.Screen
        options={{
          title: t.news,
          headerBackVisible: false,
          headerLeft: () => (
            <Ionicons
              name="arrow-back"
              size={28}
              color={dynamicColors.icon}
              style={{ marginLeft: 10 }}
              onPress={() => {
                if (fromList) {
                  router.back();
                } else {
                  router.push('/(main)/home');
                }
              }}
            />
          ),
        }}
      />

      <Image source={{ uri: news.image }} style={styles.image} />
      <Text style={[styles.title, { color: dynamicColors.text }]}>{news.title}</Text>
      <Text style={[styles.date, { color: dynamicColors.secondaryText }]}>
        {moment(news.publishedAt).format("LLL")}
      </Text>
      <Text style={[styles.description, { color: dynamicColors.text }]}>{news.description}</Text>
      <Text style={[styles.content, { color: dynamicColors.text }]}>{news.content}</Text>
      <Text
        style={[styles.link, { color: dynamicColors.link }]}
        onPress={() => Linking.openURL(news.url)}
      >
        Read more...
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  image: { width: "100%", height: 250, borderRadius: 12, marginBottom: 15 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  date: { fontSize: 12, marginBottom: 15 },
  description: { fontSize: 16, marginBottom: 10 },
  content: { fontSize: 15, marginBottom: 20 },
  link: { fontSize: 16, textDecorationLine: "underline" },
});
