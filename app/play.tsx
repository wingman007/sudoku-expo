import React, { useState } from "react";
import { View, Button, Text, StyleSheet } from "react-native";
import SudokuGrid from "../components/SudokuGrid";
import { Api, type Grid } from "../lib/api";

const emptyGrid: Grid = Array.from({ length: 9 }, () => Array(9).fill(0));

export default function PlayScreen() {
  const [grid, setGrid] = useState<Grid>(emptyGrid);
  const [msg, setMsg] = useState("");
  const [conflicts, setConflicts] = useState<boolean[][]>();

  const generate = async () => {
    const g = await Api.generate("easy");
    setGrid(g);
    setConflicts(undefined);
    setMsg("Puzzle generated.");
  };

  const validate = async () => {
    const r = await Api.validate(grid);
    setConflicts(r.conflicts);
    setMsg(r.valid ? "Valid!" : "There are conflicts.");
  };

  const solve = async () => {
    try {
      const r = await Api.solve(grid);
      setGrid(r.cells);
      setConflicts(undefined);
      setMsg("Solved!");
    } catch {
      setMsg("Cannot solve puzzle.");
    }
  };

  return (
    <View style={styles.container}>
      <SudokuGrid value={grid} onChange={setGrid} conflicts={conflicts} />

      <View style={styles.row}>
        <Button title="Generate" onPress={generate} />
        <Button title="Validate" onPress={validate} />
        <Button title="Solve" onPress={solve} />
      </View>

      <Text style={{ marginTop: 15 }}>{msg}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 30, alignItems: "center" },
  row: { flexDirection: "row", marginTop: 20, columnGap: 10 },
});
