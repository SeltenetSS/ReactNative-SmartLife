// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   ImageBackground,
//   ActivityIndicator,
//   RefreshControl,
// } from "react-native";
// import { fetchNews } from "../../../../api/news";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useRouter } from "expo-router";
// import { LinearGradient } from "expo-linear-gradient";
// import ShimmerPlaceHolder from "react-native-shimmer-placeholder";

// export default function NewsListScreen() {
//   const [news, setNews] = useState<any[]>([]);
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);
//   const [shimmer, setShimmer] = useState(true);

//   const router = useRouter();

//   const loadNews = async (pageNumber: number, isRefresh = false) => {
//     try {
//       setLoading(true);
//       const articles = await fetchNews(pageNumber);

//       setNews((prev) => {
//         const updated = isRefresh ? articles : [...prev, ...articles];
//         AsyncStorage.setItem("offlineNews", JSON.stringify(updated));
//         return updated;
//       });
//     } catch (error: any) {
//       if (error.response?.status === 429) {
//         console.log("API limit reached, loading cached news...");
//       } else {
//         console.log("Load News Error:", error);
//       }

//       const cached = await AsyncStorage.getItem("offlineNews");
//       if (cached) {
//         setNews(JSON.parse(cached));
//       }
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//       setTimeout(() => setShimmer(false), 1000);
//     }
//   };

//   useEffect(() => {
//     loadNews(1, true);
//   }, []);

//   const handleRefresh = () => {
//     setRefreshing(true);
//     setPage(1);
//     loadNews(1, true);
//   };

//   const handleLoadMore = () => {
//     if (!loading) {
//       const nextPage = page + 1;
//       setPage(nextPage);
//       loadNews(nextPage);
//     }
//   };

//   const renderItem = ({ item }: any) => (
//     <TouchableOpacity
//       className="mb-5 rounded-2xl overflow-hidden bg-white shadow-lg"
//       activeOpacity={0.8}
//       onPress={() =>
//         router.push({
//           pathname: "/(main)/screens/NewsDetailScreen" as any,
//           params: { article: JSON.stringify(item) },
//         })
//       }
//     >
//       <ImageBackground
//         source={{ uri: item.urlToImage }}
//         className="h-48 justify-end"
//         imageStyle={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
//       >
//         <LinearGradient
//           colors={["transparent", "rgba(0,0,0,0.7)"]}
//           className="p-3 rounded-b-2xl"
//         >
//           <Text className="text-white text-lg font-bold mb-1" numberOfLines={2}>
//             {item.title}
//           </Text>
//           <Text className="text-gray-200 text-xs" numberOfLines={2}>
//             {item.description}
//           </Text>
//         </LinearGradient>
//       </ImageBackground>
//       <View className="p-3">
//         <Text className="text-gray-500 text-xs">
//           {item.author || "Unknown Author"} • {new Date(item.publishedAt).toLocaleDateString()}
//         </Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <View className="flex-1 bg-gray-100">
//       <LinearGradient colors={["#1e3c72", "#2a5298"]} className="p-5">
//         <Text className="text-white text-2xl font-bold">📰 News</Text>
//       </LinearGradient>

//       {shimmer && news.length === 0 ? (
//         <View className="p-4">
//           {[1, 2, 3].map((i) => (
//             <ShimmerPlaceHolder
//               key={i}
//               style={{ height: 180, borderRadius: 16, marginBottom: 12 }}
//               shimmerColors={["#e0e0e0", "#c0c0c0", "#e0e0e0"]}
//             />
//           ))}
//         </View>
//       ) : (
//         <FlatList
//           data={news}
//           renderItem={renderItem}
//           keyExtractor={(item, index) => index.toString()}
//           onEndReached={handleLoadMore}
//           onEndReachedThreshold={0.5}
//           refreshControl={
//             <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
//           }
//           ListFooterComponent={loading ? <ActivityIndicator size="small" color="blue" /> : null}
//           contentContainerStyle={{ padding: 12 }}
//         />
//       )}
//     </View>
//   );
// }

