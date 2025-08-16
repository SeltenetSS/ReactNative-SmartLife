// import AsyncStorage from "@react-native-async-storage/async-storage";

// export const storeData = async (key,value)=>{
//     try{
//         await AsyncStorage.setItem(key,value);

//     }
//     catch(error){
//         console.log('Error storing value: ', error);
//     }
// };

// export const getData =async (key)=>{
//     try{
//         const value = await AsyncStorage.getItem(key);
//         return value;
//     }
//     catch(error){
//         console.log('Error retrieving value: ', error);
//     }
// }


import AsyncStorage from "@react-native-async-storage/async-storage";

// Məlumatı saxlamaq üçün
export const storeData = async (key: string, value: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
    console.log("Error storing value: ", error);
  }
};

// Məlumatı oxumaq üçün
export const getData = async (key: string): Promise<string | null> => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value;
  } catch (error) {
    console.log("Error retrieving value: ", error);
    return null;
  }
};
