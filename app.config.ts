import { ExpoConfig } from "expo/config";

const config: ExpoConfig = {
  name: "sudoku-expo",
  slug: "sudoku-expo",
  scheme: "sudokuexpo",
  version: "1.0.0",
  orientation: "portrait",
  extra: {
    API_BASE: process.env.API_BASE,
  },
};

export default config;
