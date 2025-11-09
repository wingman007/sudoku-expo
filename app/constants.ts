import Constants from "expo-constants";
import { Platform } from "react-native";

// Default backend API URL for your environment
// ✅ Android emulator: 10.0.2.2 == host localhost
// ✅ Web: localhost works normally
// ✅ Physical device: use LAN IP (edit below)
const DEFAULT_API_BASE =
  Platform.OS === "android"
    ? "http://10.0.2.2:8080"
    : "http://localhost:8080";

export const API_BASE =
  (Constants.expoConfig?.extra?.API_BASE as string) || DEFAULT_API_BASE;

console.log("Using API base:", API_BASE);
