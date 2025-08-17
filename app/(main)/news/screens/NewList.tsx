// app/(main)/news/NewsList.tsx
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import moment from "moment";
import { fetchNews, Article } from "./services";

export default function NewsList() {
  const [news, setNews] = useState<Article[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetchNews().then(setNews);
  }, []);

  const renderItem = ({ item }: { item: Article }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push({ pathname: "/(main)/news/screens/NewDetail", params: { article: JSON.stringify(item) } })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.cardContent}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.date}>{moment(item.publishedAt).format("LLL")}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={news}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  card: { backgroundColor: "#f9f9f9", borderRadius: 12, marginBottom: 15, overflow: "hidden", shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 5 },
  image: { width: "100%", height: 200 },
  cardContent: { padding: 10 },
  title: { fontSize: 16, fontWeight: "bold" },
  date: { fontSize: 12, color: "gray", marginTop: 5 },
});
