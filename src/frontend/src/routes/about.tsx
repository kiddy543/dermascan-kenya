import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { DISEASE_INFO } from "@/constants";
import { rootRoute } from "@/routes/root";
import { Link, createRoute } from "@tanstack/react-router";
import {
  Activity,
  BookOpen,
  Brain,
  Building2,
  FlaskConical,
  HeartHandshake,
  Lock,
  MapPin,
  Phone,
  Scale,
  Stethoscope,
} from "lucide-react";

export const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});

const algorithmSteps = [
  {
    icon: MapPin,
    title: "Body Area Scoring",
    description:
      "Each body area selected (face, scalp, arms, etc.) is weighted based on how frequently each skin condition presents in that region. For example, acne scores highly for face and back, while scabies scores highest for fingers, wrists, and the torso. Selecting multiple affected areas accumulates evidence across conditions.",
  },
  {
    icon: MapPin,
    title: "Regional Prevalence Weights",
    description:
      "Your Kenyan region adjusts the prior probability of each disease. Ringworm is more common in warm, humid coastal regions like Mombasa, Malindi, and Kisumu. Scabies risk is elevated in high-density urban areas such as Nairobi's informal settlements. Eczema is weighted higher in cooler highland areas like Nakuru and Nyeri where dry air worsens skin barrier function.",
  },
  {
    icon: FlaskConical,
    title: "Age & Itching Factors",
    description:
      "Itching intensity (scored 1–10) is a strong differentiator: scabies causes severe nighttime itching (8–10), while psoriasis may itch moderately. Age is also significant — acne predominantly affects teenagers and young adults, while psoriasis is more common in adults over 30. These numerical inputs feed directly into the classifier's feature vector.",
  },
  {
    icon: Brain,
    title: "Random Forest Classifier",
    description:
      "The algorithm uses a Random Forest with 200 decision trees, each trained on a random subset of the 1,500+ synthetic samples representing Kenyan disease patterns. Each tree votes on a disease label; votes are tallied into probability scores. This ensemble approach achieves F1-score ≥ 0.85 across all five conditions.",
  },
  {
    icon: Activity,
    title: "Probability Output",
    description:
      "The final output is a ranked probability distribution across all five diseases. The top-ranked condition with its confidence score is displayed first, followed by a horizontal bar chart showing relative likelihood. Lower-ranked conditions may still be relevant — the Treatment section expands details for every condition scored.",
  },
];

const diseases = [
  {
    key: "acne",
    prevalence: "Very Common",
    badge: "bg-accent/15 text-accent border-accent/30",
    regions: "Nationwide, especially urban areas",
  },
  {
    key: "eczema",
    prevalence: "Common",
    badge: "bg-primary/15 text-primary border-primary/30",
    regions: "Highland areas: Nairobi, Nakuru, Nyeri, Eldoret",
  },
  {
    key: "ringworm",
    prevalence: "Very Common",
    badge: "bg-destructive/15 text-destructive border-destructive/30",
    regions: "Coastal & humid: Mombasa, Malindi, Kisumu",
  },
  {
    key: "psoriasis",
    prevalence: "Moderate",
    badge: "bg-muted text-muted-foreground border-border",
    regions: "Nationwide (chronic/autoimmune)",
  },
  {
    key: "scabies",
    prevalence: "Common",
    badge: "bg-secondary text-secondary-foreground border-border",
    regions: "Dense urban areas: Nairobi, Kisumu, Mombasa",
  },
];

function SectionHeader({
  icon: Icon,
  title,
}: {
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 text-primary" />
      </div>
      <h2 className="font-display font-semibold text-lg text-foreground">
        {title}
      </h2>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      {/* Hero */}
      <div className="text-center space-y-3" data-ocid="about.hero_section">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-medical">
            <Stethoscope className="w-7 h-7 text-primary-foreground" />
          </div>
        </div>
        <h1 className="font-display font-bold text-3xl text-foreground">
          About DermaScan Kenya
        </h1>
        <p className="text-muted-foreground leading-relaxed max-w-lg mx-auto">
          An AI-powered skin disease symptom checker built specifically for
          Kenyan healthcare needs, providing accessible preliminary assessments
          for the five most common dermatological conditions.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            v1.2
          </Badge>
          <Badge variant="secondary">Random Forest Classifier</Badge>
          <Badge variant="secondary">F1 ≥ 0.85</Badge>
          <Badge variant="secondary">1,500+ Training Samples</Badge>
        </div>
      </div>

      <Separator />

      {/* What is DermaScan Kenya */}
      <section data-ocid="about.what_section">
        <SectionHeader icon={BookOpen} title="What is DermaScan Kenya?" />
        <Card className="shadow-card">
          <CardContent className="pt-4 space-y-3">
            <p className="text-sm text-muted-foreground leading-relaxed">
              DermaScan Kenya is a free, anonymous AI symptom checker designed
              to help Kenyans — especially those in rural or peri-urban areas —
              get a preliminary assessment for common skin conditions. Kenya
              faces significant healthcare access challenges: specialist
              dermatology services are concentrated in Nairobi, Mombasa, and a
              handful of major county hospitals.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              By answering a short questionnaire about your symptoms, body area,
              region, and personal factors, you receive a probability-ranked
              assessment with Kenyan-specific treatment recommendations in under
              60 seconds — accessible on any mobile device, including on 2G/3G
              networks.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* How the Algorithm Works */}
      <section data-ocid="about.algorithm_section">
        <SectionHeader icon={Brain} title="How the Algorithm Works" />
        <div className="space-y-3">
          {algorithmSteps.map((step, idx) => (
            <Card key={step.title} className="shadow-card">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-1">
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Diseases Covered */}
      <section data-ocid="about.diseases_section">
        <SectionHeader icon={FlaskConical} title="5 Conditions Covered" />
        <div className="space-y-3">
          {diseases.map(({ key, prevalence, badge, regions }) => {
            const info = DISEASE_INFO[key];
            if (!info) return null;
            return (
              <Card key={key} className="shadow-card">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-sm text-foreground">
                      {info.displayName}
                    </CardTitle>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <Badge className={`text-xs border ${badge}`}>
                        {prevalence}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-xs text-primary flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {regions}
                  </p>
                </CardHeader>
                <CardContent className="pt-0 pb-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {info.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Data Privacy */}
      <section data-ocid="about.privacy_section">
        <SectionHeader icon={Lock} title="Data Privacy" />
        <Card className="shadow-card border-primary/20">
          <CardContent className="pt-4 space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Lock className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">
                  Anonymous by Design
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  No personal identifiable information (PII) is collected. We do
                  not ask for your name, phone number, email address, or
                  national ID. Assessment data is stored anonymously — only
                  symptom inputs and algorithmic outputs are retained for model
                  improvement.
                </p>
              </div>
            </div>
            <Separator />
            <ul className="space-y-2">
              {[
                "No user accounts or login required",
                "No names, phone numbers, or email addresses collected",
                "Assessment data stored without any personal identifiers",
                "Data never shared with third parties or insurance companies",
                "You may clear your assessment at any time by starting a new session",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-2 text-xs text-muted-foreground"
                >
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Disclaimer */}
      <section data-ocid="about.disclaimer_section">
        <SectionHeader icon={Scale} title="Important Disclaimer" />
        <div className="flex gap-3 rounded-xl border border-accent/40 bg-accent/10 p-4">
          <Scale className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">
              Not a Medical Diagnosis
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              DermaScan Kenya is an informational tool only. Results are based
              on statistical patterns and{" "}
              <strong>should not be treated as a medical diagnosis</strong>.
              Always consult a qualified dermatologist or medical professional
              at your nearest clinic or referral hospital.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In emergencies, visit your nearest county referral hospital or
              call Kenya's emergency services at{" "}
              <strong className="text-foreground">0800 723 253</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Contact / Support */}
      <section data-ocid="about.contact_section">
        <SectionHeader icon={HeartHandshake} title="Contact & Support" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Card className="shadow-card">
            <CardContent className="pt-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">
                    Kenyan Dermatology Resources
                  </p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>Kenyatta National Hospital — Dermatology Dept</li>
                    <li>Aga Khan Hospital Nairobi</li>
                    <li>Mombasa Coast General Hospital</li>
                    <li>Your nearest County Referral Hospital</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="pt-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">
                    Useful Numbers
                  </p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>
                      Emergency:{" "}
                      <strong className="text-foreground">0800 723 253</strong>
                    </li>
                    <li>
                      MOH Helpline:{" "}
                      <strong className="text-foreground">0800 720 553</strong>
                    </li>
                    <li>
                      NHIF:{" "}
                      <strong className="text-foreground">0800 720 601</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <p className="text-xs text-muted-foreground mt-3 text-center">
          For app support and feedback, visit{" "}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
          .
        </p>
      </section>

      {/* CTA */}
      <div className="text-center pt-2" data-ocid="about.cta_section">
        <Link to="/" search={{ reset: 0 }}>
          <button
            type="button"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-medical hover:bg-primary/90 transition-smooth"
            data-ocid="about.start_assessment_button"
          >
            <Activity className="w-4 h-4" />
            Start Your Assessment
          </button>
        </Link>
      </div>
    </div>
  );
}
