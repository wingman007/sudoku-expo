import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { Api } from "../lib/api";

export default function HomeScreen() {
  const [status, setStatus] = useState("");

  const testBackend = async () => {
    try {
      const result = await Api.health();
      setStatus("Backend OK: " + result);
    } catch (e: any) {
      setStatus("Error: " + e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sudoku App</Text>

      <Button title="Test Backend" onPress={testBackend} />
      <Text style={{ marginTop: 10 }}>{status}</Text>

      <View style={{ marginTop: 30 }}>
        <Link href="/play" asChild>
          <Button title="Start Playing" />
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, marginBottom: 20 },
});
