import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import type { Grid } from "../lib/api";

type Props = {
  value: Grid;
  onChange: (g: Grid) => void;
  conflicts?: boolean[][];
};

export default function SudokuGrid({ value, onChange, conflicts }: Props) {
  const updateCell = (r: number, c: number, text: string) => {
    const n = parseInt(text, 10);
    const v = Number.isInteger(n) && n >= 1 && n <= 9 ? n : 0;

    const clone = value.map(row => [...row]);
    clone[r][c] = v;
    onChange(clone);
  };

  return (
    <View style={styles.grid}>
      {value.map((row, r) => (
        <View key={r} style={styles.row}>
          {row.map((cell, c) => {
            const bad = conflicts?.[r]?.[c];
            const thickBottom = (r % 3 === 2);
            const thickRight = (c % 3 === 2);

            return (
              <TextInput
                key={`${r}-${c}`}
                style={[
                  styles.cell,
                  thickBottom && styles.thickBottom,
                  thickRight && styles.thickRight,
                  bad && styles.bad,
                ]}
                keyboardType="number-pad"
                value={cell === 0 ? "" : String(cell)}
                maxLength={1}
                onChangeText={(t) => updateCell(r, c, t)}
                textAlign="center"
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { padding: 8, alignSelf: "center" },
  row: { flexDirection: "row" },
  cell: {
    width: 36,
    height: 36,
    borderWidth: 1,
    borderColor: "#666",
    margin: 1,
    fontSize: 18,
    backgroundColor: "#fff",
  },
  thickRight: { borderRightWidth: 2 },
  thickBottom: { borderBottomWidth: 2 },
  bad: { backgroundColor: "#ffd6d6" },
});
