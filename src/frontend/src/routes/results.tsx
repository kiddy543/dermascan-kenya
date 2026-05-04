import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DISEASE_INFO } from "@/constants";
import { rootRoute } from "@/routes/root";
import type { AssessmentResult, DiseaseScore } from "@/types/assessment";
import { createRoute, useNavigate, useSearch } from "@tanstack/react-router";
import {
  AlertTriangle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCopy,
  RefreshCcw,
  Shield,
} from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

export const resultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/results",
  validateSearch: (search: Record<string, unknown>) => ({
    result: typeof search.result === "string" ? search.result : "",
  }),
  component: ResultsPage,
});

function getSeverityColor(confidence: number): string {
  if (confidence >= 70)
    return "bg-destructive/15 text-destructive border-destructive/30";
  if (confidence >= 45) return "bg-accent/15 text-accent border-accent/30";
  return "bg-primary/15 text-primary border-primary/30";
}

function TreatmentCard({
  diseaseKey,
  rank,
  score,
  defaultOpen,
}: {
  diseaseKey: string;
  rank: number;
  score: number;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const info = DISEASE_INFO[diseaseKey];
  if (!info) return null;

  return (
    <Card
      className={`shadow-card transition-smooth ${
        rank === 1 ? "border-primary/30 bg-primary/5" : "border-border"
      }`}
      data-ocid={`results.treatment_card.${rank}`}
    >
      <button
        type="button"
        className="w-full text-left"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        data-ocid={`results.treatment_card_toggle.${rank}`}
      >
        <CardHeader className="py-3 px-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 ${
                  rank === 1
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {rank}
              </span>
              <span
                className={`text-sm font-semibold truncate ${
                  rank === 1 ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {info.displayName}
              </span>
              <Badge
                variant="secondary"
                className={`text-xs flex-shrink-0 ${
                  rank === 1
                    ? "bg-primary/10 text-primary border-primary/20"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {score}%
              </Badge>
            </div>
            <div className="flex-shrink-0 text-muted-foreground">
              {open ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </div>
          </div>
        </CardHeader>
      </button>

      {open && (
        <CardContent className="pt-0 pb-4 px-4">
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            {info.description}
          </p>

          <div className="mb-3">
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-2">
              Treatments
            </p>
            <ul
              className="space-y-1.5"
              data-ocid={`results.treatments_list.${rank}`}
            >
              {info.treatments.map((t) => (
                <li
                  key={t.slice(0, 30)}
                  className="flex gap-2 text-xs text-foreground"
                >
                  <span className="text-primary font-bold mt-0.5 flex-shrink-0">
                    •
                  </span>
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-2">
              Prevention
            </p>
            <ul
              className="space-y-1.5"
              data-ocid={`results.prevention_list.${rank}`}
            >
              {info.prevention.map((tip) => (
                <li
                  key={tip.slice(0, 30)}
                  className="flex gap-2 text-xs text-muted-foreground"
                >
                  <span className="text-accent font-bold mt-0.5 flex-shrink-0">
                    •
                  </span>
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      )}
    </Card>
  );
}

function CustomBarLabel(props: {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  value?: number;
}) {
  const { x = 0, y = 0, width = 0, height = 0, value = 0 } = props;
  return (
    <text
      x={x + width + 6}
      y={y + height / 2}
      dy={4}
      fontSize={11}
      fill="currentColor"
      className="fill-muted-foreground"
    >
      {value}%
    </text>
  );
}

function ResultsPage() {
  const navigate = useNavigate();
  const { result: resultJson } = useSearch({ from: resultsRoute.id });
  const [copied, setCopied] = useState(false);

  if (!resultJson) {
    void navigate({ to: "/", search: { reset: Date.now() } });
    return null;
  }

  const result: AssessmentResult = JSON.parse(resultJson) as AssessmentResult;
  const topInfo =
    DISEASE_INFO[result.topDisease.toLowerCase()] ?? DISEASE_INFO.eczema;
  const sortedScores: DiseaseScore[] = [...result.scores].sort(
    (a, b) => b.score - a.score,
  );

  const chartData = sortedScores.map((s) => ({
    name: DISEASE_INFO[s.disease.toLowerCase()]?.displayName ?? s.disease,
    value: s.score,
    key: s.disease,
  }));

  function handleShare() {
    const lines = [
      "DermaScan Kenya — Assessment Results",
      "",
      `Top Match: ${topInfo.displayName} (${result.confidence}% confidence)`,
      `Severity: ${topInfo.severityLabel}`,
      "",
      "All Predictions:",
      ...sortedScores.map((s) => {
        const name =
          DISEASE_INFO[s.disease.toLowerCase()]?.displayName ?? s.disease;
        return `  ${name}: ${s.score}%`;
      }),
      "",
      "DISCLAIMER: This is not a medical diagnosis. Please consult a healthcare professional.",
    ];
    void navigator.clipboard.writeText(lines.join("\n")).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    });
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-5">
      {/* Back / New Assessment */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() =>
            void navigate({ to: "/", search: { reset: Date.now() } })
          }
          className="-ml-2 text-muted-foreground"
          data-ocid="results.back_button"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="gap-1.5 text-xs"
            data-ocid="results.share_button"
          >
            <ClipboardCopy className="w-3.5 h-3.5" />
            {copied ? "Copied!" : "Share Results"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              void navigate({ to: "/", search: { reset: Date.now() } })
            }
            className="gap-1.5 text-xs"
            data-ocid="results.new_assessment_button"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            New Assessment
          </Button>
        </div>
      </div>

      {/* Hero result */}
      <Card className="shadow-medical border-primary/20 overflow-hidden">
        <div className="h-2 w-full bg-gradient-to-r from-primary via-primary/70 to-accent" />
        <CardContent className="pt-5 pb-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1.5">
                Most Likely Condition
              </p>
              <h1 className="font-display font-bold text-3xl text-foreground leading-tight break-words">
                {topInfo.displayName}
              </h1>
              <div className="mt-2">
                <Badge
                  className={`border text-xs font-semibold ${getSeverityColor(
                    result.confidence,
                  )}`}
                  data-ocid="results.severity_badge"
                >
                  {topInfo.severityLabel}
                </Badge>
              </div>
            </div>
            <div
              className="flex-shrink-0 flex flex-col items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20"
              data-ocid="results.confidence_badge"
            >
              <span className="font-display font-bold text-2xl text-primary leading-none">
                {result.confidence}%
              </span>
              <span className="text-xs text-muted-foreground mt-1 text-center leading-tight">
                confidence
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mt-4">
            {topInfo.description}
          </p>
        </CardContent>
      </Card>

      {/* Disclaimer box */}
      <div
        className="flex gap-3 rounded-xl border border-accent/40 bg-accent/10 p-4"
        role="alert"
        data-ocid="results.disclaimer_box"
      >
        <AlertTriangle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
        <p className="text-sm text-foreground leading-relaxed">
          <strong>Medical Disclaimer:</strong> This assessment is for
          informational purposes only and is <strong>NOT a substitute</strong>{" "}
          for professional medical diagnosis. Please consult a qualified
          healthcare provider for proper diagnosis and treatment.
        </p>
      </div>

      {/* Probability chart */}
      <Card className="shadow-card" data-ocid="results.predictions_chart">
        <CardHeader className="pb-1">
          <CardTitle className="text-base flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            Disease Probability
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2 pb-4">
          <ResponsiveContainer width="100%" height={160}>
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 48, left: 0, bottom: 0 }}
              barCategoryGap="20%"
            >
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis
                type="category"
                dataKey="name"
                width={90}
                tick={{ fontSize: 11, fill: "currentColor" }}
                className="fill-muted-foreground"
                tickLine={false}
                axisLine={false}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                <LabelList content={<CustomBarLabel />} />
                {chartData.map((entry, index) => (
                  <Cell
                    key={entry.key}
                    fill={
                      index === 0
                        ? "oklch(0.55 0.18 180)"
                        : "oklch(0.88 0.02 85)"
                    }
                    data-ocid={`results.prediction.${index + 1}`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Treatment cards */}
      <section data-ocid="results.treatments_section">
        <h2 className="font-display font-semibold text-base text-foreground mb-3">
          Treatment &amp; Prevention
        </h2>
        <div className="space-y-3">
          {sortedScores.map((s, idx) => (
            <TreatmentCard
              key={s.disease}
              diseaseKey={s.disease.toLowerCase()}
              rank={idx + 1}
              score={s.score}
              defaultOpen={idx === 0}
            />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <Button
        onClick={() =>
          void navigate({ to: "/", search: { reset: Date.now() } })
        }
        className="w-full min-h-[52px] text-base font-semibold shadow-medical"
        data-ocid="results.start_new_button"
      >
        Start New Assessment
      </Button>
    </div>
  );
}
