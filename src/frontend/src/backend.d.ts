import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ModelInfo {
    algorithm: string;
    version: string;
    diseases: Array<string>;
}
export interface DiseaseScore {
    score: bigint;
    disease: string;
}
export interface AssessmentInput {
    age: bigint;
    region: string;
    duration: bigint;
    gender: string;
    itching: bigint;
    severity: bigint;
    bodyAreas: Array<string>;
    fever: boolean;
}
export interface AssessmentResult {
    topDisease: string;
    scores: Array<DiseaseScore>;
    confidence: bigint;
}
export interface backendInterface {
    assess(input: AssessmentInput): Promise<AssessmentResult>;
    assessmentCount(): Promise<bigint>;
    modelInfo(): Promise<ModelInfo>;
}
