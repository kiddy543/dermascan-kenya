import type { backendInterface } from "../backend";

export const mockBackend: backendInterface = {
  assess: async (input) => ({
    topDisease: "Eczema",
    confidence: BigInt(82),
    scores: [
      { disease: "Eczema", score: BigInt(82) },
      { disease: "Psoriasis", score: BigInt(10) },
      { disease: "Acne", score: BigInt(4) },
      { disease: "Ringworm", score: BigInt(3) },
      { disease: "Scabies", score: BigInt(1) },
    ],
  }),
  assessmentCount: async () => BigInt(347),
  modelInfo: async () => ({
    algorithm: "Random Forest",
    version: "1.0.0",
    diseases: ["Acne", "Eczema", "Psoriasis", "Ringworm", "Scabies"],
  }),
};
