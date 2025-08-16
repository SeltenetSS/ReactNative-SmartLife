// export const theme= {
//     bgWhite:opacity =>`rgba(255,255,255, ${opacity})`
// }

// app/(main)/weather/theme/index.ts

export const theme = {
  bgWhite: (opacity: number): string => `rgba(255,255,255, ${opacity})`,
};
