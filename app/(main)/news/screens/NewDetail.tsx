// app/(main)/news/NewsDetail.tsx
import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, Linking } from "react-native";
import { useLocalSearchParams } from "expo-router";
import moment from "moment";

export default function NewsDetail() {
  const { article } = useLocalSearchParams();
  const news = JSON.parse(article as string);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: news.image }} style={styles.image} />
      <Text style={styles.title}>{news.title}</Text>
      <Text style={styles.date}>{moment(news.publishedAt).format("LLL")}</Text>
      <Text style={styles.description}>{news.description}</Text>
      <Text style={styles.content}>{news.content}</Text>
      <Text style={styles.link} onPress={() => Linking.openURL(news.url)}>Read more...</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  image: { width: "100%", height: 250, borderRadius: 12, marginBottom: 15 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  date: { fontSize: 12, color: "gray", marginBottom: 15 },
  description: { fontSize: 16, marginBottom: 10 },
  content: { fontSize: 15, marginBottom: 20 },
  link: { fontSize: 16, color: "blue", textDecorationLine: "underline" },
});
