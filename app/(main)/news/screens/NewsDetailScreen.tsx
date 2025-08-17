// import React from "react";
// import { View, Text, ImageBackground, ScrollView, TouchableOpacity, Linking } from "react-native";
// import { useLocalSearchParams } from "expo-router";
// import { LinearGradient } from "expo-linear-gradient";

// export default function NewsDetailScreen() {
//   const { article } = useLocalSearchParams();
//   let news: any = {};

//   try {
//     news = article ? JSON.parse(article as string) : {};
//   } catch (e) {
//     console.log("Parse Error:", e);
//   }

//   if (!news.title) {
//     return (
//       <View className="flex-1 justify-center items-center">
//         <Text className="text-gray-500">No news data available</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView className="flex-1 bg-white">
//       {news.urlToImage && (
//         <ImageBackground
//           source={{ uri: news.urlToImage }}
//           className="h-72 justify-end"
//         >
//           <LinearGradient
//             colors={["transparent", "rgba(0,0,0,0.8)"]}
//             className="p-4"
//           >
//             <Text className="text-white text-2xl font-bold" numberOfLines={3}>
//               {news.title}
//             </Text>
//           </LinearGradient>
//         </ImageBackground>
//       )}

//       <View className="p-5">
//         <Text className="text-gray-500 mb-3">
//           {news.author || "Unknown Author"} • {new Date(news.publishedAt).toLocaleDateString()}
//         </Text>

//         <Text className="text-base leading-6 text-gray-800 mb-6">
//           {news.content || news.description || "No detailed content available."}
//         </Text>

//         {news.url && (
//           <TouchableOpacity
//             onPress={() => Linking.openURL(news.url)}
//             className="bg-blue-600 rounded-2xl p-4"
//           >
//             <Text className="text-center text-white font-bold">
//               🔗 Read Full Article
//             </Text>
//           </TouchableOpacity>
//         )}
//       </View>
//     </ScrollView>
//   );
// }


