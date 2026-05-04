import { createActor } from "@/backend";
import type { AssessmentInput, AssessmentResult } from "@/types/assessment";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";

export function useAssessment() {
  const { actor, isFetching } = useActor(createActor);

  return useMutation<AssessmentResult, Error, AssessmentInput>({
    mutationFn: async (input: AssessmentInput) => {
      if (!actor || isFetching) {
        throw new Error("Backend not ready. Please try again.");
      }
      // Map to backend BigInt types
      const backendInput = {
        bodyAreas: input.bodyAreas,
        duration: BigInt(input.duration),
        severity: BigInt(input.severity),
        itching: BigInt(input.itching),
        age: BigInt(input.age),
        gender: input.gender,
        region: input.region,
        fever: input.fever,
      };
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const raw = await (actor as any).assess(backendInput);
      return {
        scores: raw.scores.map((s: { disease: string; score: bigint }) => ({
          disease: s.disease,
          score: Number(s.score),
        })),
        topDisease: raw.topDisease,
        confidence: Number(raw.confidence),
      } as AssessmentResult;
    },
  });
}
