import { API_BASE } from "../app/constants";

export type Grid = number[][];

export type ValidateResponse = {
  valid: boolean;
  conflicts: boolean[][];
};

export type SolveResponse = {
  cells: Grid;
};

async function asJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${txt}`);
  }
  return res.json();
}

export const Api = {
  health: async (): Promise<string> => {
    const res = await fetch(`${API_BASE}/api/health`);
    if (!res.ok) throw new Error("Backend not reachable");
    return res.text();
  },

  generate: async (difficulty: "easy" | "medium" | "hard" = "easy"): Promise<Grid> =>
    asJson<Grid>(await fetch(`${API_BASE}/api/sudoku/generate?difficulty=${difficulty}`)),

  validate: async (cells: Grid): Promise<ValidateResponse> =>
    asJson<ValidateResponse>(
      await fetch(`${API_BASE}/api/sudoku/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cells }),
      })
    ),

  solve: async (cells: Grid): Promise<SolveResponse> =>
    asJson<SolveResponse>(
      await fetch(`${API_BASE}/api/sudoku/solve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cells }),
      })
    ),
};
