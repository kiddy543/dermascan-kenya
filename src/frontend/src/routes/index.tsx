import { SliderInput } from "@/components/SliderInput";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BODY_AREAS, KENYAN_REGIONS } from "@/constants";
import { useAssessment } from "@/hooks/useAssessment";
import { rootRoute } from "@/routes/root";
import type { AssessmentInput, AssessmentResult } from "@/types/assessment";
import { createRoute, useNavigate, useSearch } from "@tanstack/react-router";
import {
  AlertCircle,
  CheckIcon,
  Loader2,
  RotateCcw,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const DEFAULT_INPUT: AssessmentInput = {
  bodyAreas: [],
  duration: 2,
  severity: 5,
  itching: 5,
  age: 28,
  gender: "",
  region: "",
  fever: false,
};

const GENDER_OPTIONS = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
  { value: "Prefer not to say", label: "Prefer not to say" },
];

export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  validateSearch: (search: Record<string, unknown>) => ({
    reset: typeof search.reset === "number" ? (search.reset as number) : 0,
  }),
  component: HomePageWrapper,
});

function HomePageWrapper() {
  const { reset } = useSearch({ from: indexRoute.id });
  return <HomePage key={reset ?? 0} />;
}

function HomePage() {
  const navigate = useNavigate();
  const [input, setInput] = useState<AssessmentInput>(DEFAULT_INPUT);
  const { mutate, isPending, error, reset: resetMutation } = useAssessment();

  function toggleArea(id: string) {
    setInput((prev) => ({
      ...prev,
      bodyAreas: prev.bodyAreas.includes(id)
        ? prev.bodyAreas.filter((a) => a !== id)
        : [...prev.bodyAreas, id],
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutate(input, {
      onSuccess: (result: AssessmentResult) => {
        void navigate({
          to: "/results",
          search: { result: JSON.stringify(result) },
        });
      },
      onError: (err) => {
        toast.error(err.message || "Assessment failed. Please try again.", {
          action: {
            label: "Retry",
            onClick: () => {
              resetMutation();
              mutate(input, {
                onSuccess: (result: AssessmentResult) => {
                  void navigate({
                    to: "/results",
                    search: { result: JSON.stringify(result) },
                  });
                },
              });
            },
          },
        });
      },
    });
  }

  function handleReset() {
    setInput(DEFAULT_INPUT);
    resetMutation();
  }

  const isValid =
    input.bodyAreas.length > 0 &&
    input.gender !== "" &&
    input.region !== "" &&
    input.age >= 1 &&
    input.age <= 120;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
      {/* Hero Section */}
      <div className="rounded-2xl bg-primary/5 border border-primary/20 px-5 py-6 text-center space-y-3">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-1">
          <Stethoscope className="w-7 h-7 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground mb-1">
            Skin Symptom Checker
          </h1>
          <p className="text-muted-foreground text-sm max-w-sm mx-auto leading-relaxed">
            Get a preliminary assessment of common skin conditions — acne,
            eczema, ringworm, psoriasis, and scabies.
          </p>
        </div>
        <div className="inline-flex items-start gap-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/50 rounded-lg px-3 py-2 text-left">
          <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
            <strong>Not a medical diagnosis.</strong> This tool is for
            preliminary information only. Always consult a qualified healthcare
            professional.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
        data-ocid="assessment.form"
      >
        {/* Section 1 — Body Areas */}
        <Card className="shadow-card overflow-hidden">
          <CardHeader className="pb-3 bg-muted/30 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex-shrink-0">
                1
              </span>
              <div>
                <CardTitle className="text-base">Affected Body Areas</CardTitle>
                <CardDescription className="text-xs mt-0.5">
                  Select all areas where symptoms appear (at least one required)
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-2"
              data-ocid="assessment.body_areas"
            >
              {BODY_AREAS.map((area) => {
                const selected = input.bodyAreas.includes(area.id);
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => toggleArea(area.id)}
                    data-ocid={`assessment.area_${area.id}`}
                    className={`min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-medium border transition-smooth text-left flex items-center gap-2 ${
                      selected
                        ? "bg-primary/10 border-primary text-primary"
                        : "bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-foreground hover:bg-primary/5"
                    }`}
                    aria-pressed={selected}
                  >
                    <span
                      className={`w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition-smooth ${
                        selected ? "bg-primary border-primary" : "border-border"
                      }`}
                    >
                      {selected && (
                        <CheckIcon className="w-3 h-3 text-primary-foreground" />
                      )}
                    </span>
                    {area.label}
                  </button>
                );
              })}
            </div>
            {input.bodyAreas.length === 0 && (
              <p className="text-xs text-destructive mt-2 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Please select at least one area to continue
              </p>
            )}
            {input.bodyAreas.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t border-border">
                {input.bodyAreas.map((id) => {
                  const area = BODY_AREAS.find((a) => a.id === id);
                  return (
                    <Badge key={id} variant="secondary" className="text-xs">
                      {area?.label ?? id}
                    </Badge>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Section 2 — Symptom Details */}
        <Card className="shadow-card overflow-hidden">
          <CardHeader className="pb-3 bg-muted/30 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex-shrink-0">
                2
              </span>
              <div>
                <CardTitle className="text-base">Symptom Details</CardTitle>
                <CardDescription className="text-xs mt-0.5">
                  Rate the intensity and duration of your symptoms
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-4 space-y-5">
            <SliderInput
              id="duration"
              label="How long have you had this? (weeks)"
              value={input.duration}
              min={1}
              max={12}
              minLabel="1 week"
              maxLabel="12 weeks"
              onChange={(v) => setInput((p) => ({ ...p, duration: v }))}
              data-ocid="assessment.duration_slider"
            />
            <SliderInput
              id="severity"
              label="Severity of symptoms"
              value={input.severity}
              min={1}
              max={10}
              minLabel="Very mild"
              maxLabel="Very severe"
              onChange={(v) => setInput((p) => ({ ...p, severity: v }))}
              data-ocid="assessment.severity_slider"
            />
            <SliderInput
              id="itching"
              label="Itching intensity"
              value={input.itching}
              min={1}
              max={10}
              minLabel="No itch"
              maxLabel="Unbearable"
              onChange={(v) => setInput((p) => ({ ...p, itching: v }))}
              data-ocid="assessment.itching_slider"
            />
          </CardContent>
        </Card>

        {/* Section 3 — Personal Information */}
        <Card className="shadow-card overflow-hidden">
          <CardHeader className="pb-3 bg-muted/30 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex-shrink-0">
                3
              </span>
              <div>
                <CardTitle className="text-base">
                  Personal Information
                </CardTitle>
                <CardDescription className="text-xs mt-0.5">
                  Helps tailor the assessment — no data is stored with your
                  identity
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-4 space-y-5">
            {/* Age */}
            <div className="space-y-2">
              <Label htmlFor="age" className="text-sm font-semibold">
                Age{" "}
                <span className="font-normal text-muted-foreground">
                  (years)
                </span>
              </Label>
              <input
                id="age"
                type="number"
                min={1}
                max={120}
                value={input.age}
                onChange={(e) => {
                  const v = Number.parseInt(e.target.value, 10);
                  if (!Number.isNaN(v)) setInput((p) => ({ ...p, age: v }));
                }}
                data-ocid="assessment.age_input"
                placeholder="e.g. 28"
                className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
              {(input.age < 1 || input.age > 120) && (
                <p
                  className="text-xs text-destructive flex items-center gap-1"
                  data-ocid="assessment.age.field_error"
                >
                  <AlertCircle className="w-3 h-3" /> Age must be between 1 and
                  120
                </p>
              )}
            </div>

            {/* Gender */}
            <fieldset className="border-0 m-0 p-0 space-y-2">
              <legend className="text-sm font-semibold text-foreground mb-2">
                Gender
              </legend>
              <div
                className="grid grid-cols-2 gap-2"
                data-ocid="assessment.gender_radio_group"
              >
                {GENDER_OPTIONS.map((opt) => {
                  const gid = `gender_${opt.value
                    .toLowerCase()
                    .replace(/[^a-z0-9]/g, "_")}`;
                  const checked = input.gender === opt.value;
                  return (
                    <label
                      key={opt.value}
                      htmlFor={gid}
                      data-ocid={`assessment.${gid}`}
                      className={`min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium border transition-smooth flex items-center gap-2 cursor-pointer ${
                        checked
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-foreground hover:bg-primary/5"
                      }`}
                    >
                      <input
                        id={gid}
                        type="radio"
                        name="gender"
                        value={opt.value}
                        checked={checked}
                        onChange={() =>
                          setInput((p) => ({ ...p, gender: opt.value }))
                        }
                        className="sr-only"
                      />
                      <span
                        className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                          checked ? "border-primary" : "border-border"
                        }`}
                      >
                        {checked && (
                          <span className="w-2 h-2 rounded-full bg-primary" />
                        )}
                      </span>
                      {opt.label}
                    </label>
                  );
                })}
              </div>
              {input.gender === "" && (
                <p
                  className="text-xs text-muted-foreground"
                  data-ocid="assessment.gender.field_error"
                >
                  Please select a gender option
                </p>
              )}
            </fieldset>
            {/* Region */}
            <div className="space-y-2">
              <Label htmlFor="region" className="text-sm font-semibold">
                Region / County
              </Label>
              <Select
                value={input.region}
                onValueChange={(v) => setInput((p) => ({ ...p, region: v }))}
              >
                <SelectTrigger
                  id="region"
                  data-ocid="assessment.region_select"
                  className="min-h-[44px]"
                >
                  <SelectValue placeholder="Select your region in Kenya" />
                </SelectTrigger>
                <SelectContent>
                  {KENYAN_REGIONS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {input.region === "" && (
                <p
                  className="text-xs text-muted-foreground"
                  data-ocid="assessment.region.field_error"
                >
                  Please select your region
                </p>
              )}
            </div>

            {/* Fever */}
            <fieldset className="border-0 m-0 p-0 space-y-2">
              <legend className="text-sm font-semibold text-foreground mb-2">
                Do you have a fever or high temperature?
              </legend>
              <div className="flex gap-3">
                {(
                  [
                    { label: "Yes", val: true },
                    { label: "No", val: false },
                  ] as const
                ).map((opt) => {
                  const fid = `fever_${opt.val ? "yes" : "no"}`;
                  const checked = input.fever === opt.val;
                  return (
                    <label
                      key={String(opt.val)}
                      htmlFor={fid}
                      data-ocid={`assessment.${fid}`}
                      className={`min-h-[44px] flex-1 px-4 py-2 rounded-lg text-sm font-medium border transition-smooth flex items-center justify-center gap-2 cursor-pointer ${
                        checked
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-foreground hover:bg-primary/5"
                      }`}
                    >
                      <input
                        id={fid}
                        type="radio"
                        name="fever"
                        value={String(opt.val)}
                        checked={checked}
                        onChange={() =>
                          setInput((p) => ({ ...p, fever: opt.val }))
                        }
                        className="sr-only"
                      />
                      <span
                        className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                          checked ? "border-primary" : "border-border"
                        }`}
                      >
                        {checked && (
                          <span className="w-2 h-2 rounded-full bg-primary" />
                        )}
                      </span>
                      {opt.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </CardContent>
        </Card>

        {/* Error banner */}
        {error && (
          <div
            className="flex items-start gap-3 p-4 rounded-xl bg-destructive/8 border border-destructive/20 text-destructive"
            data-ocid="assessment.error_state"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">Assessment failed</p>
              <p className="text-xs mt-0.5 opacity-80">{error.message}</p>
            </div>
            <button
              type="button"
              onClick={() => mutate(input)}
              className="text-xs font-semibold underline underline-offset-2 hover:opacity-70 transition-smooth flex-shrink-0"
              data-ocid="assessment.retry_button"
            >
              Retry
            </button>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            className="min-h-[52px] px-6 text-sm"
            data-ocid="assessment.reset_button"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Clear
          </Button>
          <Button
            type="submit"
            disabled={!isValid || isPending}
            className="flex-1 min-h-[52px] text-base font-semibold"
            data-ocid="assessment.submit_button"
          >
            {isPending ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Analysing symptoms…
              </>
            ) : (
              <>
                <Stethoscope className="w-5 h-5 mr-2" />
                Check My Symptoms
              </>
            )}
          </Button>
        </div>

        {!isValid && (
          <p
            className="text-center text-xs text-muted-foreground"
            data-ocid="assessment.form.loading_state"
          >
            {input.bodyAreas.length === 0
              ? "Select at least one body area to continue"
              : input.gender === ""
                ? "Please select your gender"
                : input.region === ""
                  ? "Please select your region"
                  : "Please enter a valid age (1–120)"}
          </p>
        )}
      </form>

      {/* Medical disclaimer */}
      <Card className="bg-muted/30 border-border/60 shadow-none">
        <CardContent className="py-4">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Medical Disclaimer:</strong>{" "}
            This tool provides preliminary information only and is not a
            substitute for professional medical advice, diagnosis, or treatment.
            Always consult a qualified healthcare provider. In Kenya, visit your
            nearest Community Health Centre, county hospital, or call{" "}
            <strong className="text-foreground">0800 720 021</strong> (Ministry
            of Health free helpline).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
