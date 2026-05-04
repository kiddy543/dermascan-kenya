import type { DiseaseInfo } from "@/types/assessment";

export const KENYAN_REGIONS: string[] = [
  "Nairobi",
  "Mombasa",
  "Kisumu",
  "Nakuru",
  "Eldoret",
  "Thika",
  "Malindi",
  "Kitale",
  "Garissa",
  "Nyeri",
  "Other",
];

export interface BodyArea {
  id: string;
  label: string;
}

export const BODY_AREAS: BodyArea[] = [
  { id: "face", label: "Face" },
  { id: "neck", label: "Neck" },
  { id: "back", label: "Back" },
  { id: "arms", label: "Arms" },
  { id: "legs", label: "Legs" },
  { id: "chest", label: "Chest" },
  { id: "fingers_wrists", label: "Fingers / Wrists" },
  { id: "elbows_knees", label: "Elbows / Knees" },
  { id: "scalp", label: "Scalp" },
];

export const DISEASE_INFO: Record<string, DiseaseInfo> = {
  acne: {
    displayName: "Acne",
    description:
      "A common skin condition where hair follicles become clogged with oil and dead skin cells, causing pimples, blackheads, or whiteheads, often on the face and back.",
    treatments: [
      "Use a gentle cleanser twice daily with lukewarm water",
      "Apply benzoyl peroxide 2.5% gel (available at Nairobi pharmacies like Goodlife) to affected areas",
      "Avoid squeezing pimples to prevent scarring and infection",
      "Visit a dermatology clinic at Kenyatta National Hospital or Aga Khan Hospital for severe cases",
      "Tetracycline or doxycycline antibiotics may be prescribed by a doctor for bacterial acne",
    ],
    prevention: [
      "Wash your face morning and evening with clean water",
      "Avoid oily or heavy skin products in Kenya's humid coastal regions",
      "Maintain a balanced diet and limit sugary foods common in urban areas",
      "Change pillowcases regularly to reduce bacterial build-up",
    ],
    severityLabel: "Mild to Moderate",
  },
  eczema: {
    displayName: "Eczema",
    description:
      "A chronic inflammatory skin condition causing dry, itchy, and inflamed patches. Common in Kenya's highland regions due to cool, dry air and dust exposure.",
    treatments: [
      "Apply unscented petroleum jelly (Vaseline) or aqueous cream to moisturise affected areas daily",
      "Use hydrocortisone 1% cream (OTC at most Kenyan pharmacies) for flare-ups",
      "Take cool baths and pat skin dry gently — avoid hot showers common in cooler highland areas",
      "Seek prescription-strength corticosteroids from a doctor at Mission hospitals or county hospitals",
      "Antihistamines like cetirizine can relieve nighttime itching",
    ],
    prevention: [
      "Identify and avoid personal triggers such as dust, pollen, or harsh soaps",
      "Use mild, fragrance-free soap — avoid medicated soaps with harsh chemicals",
      "Wear loose-fitting cotton clothes, especially during Nairobi's dry season",
      "Humidify indoor spaces during cold, dry highland weather",
    ],
    severityLabel: "Moderate to Severe",
  },
  ringworm: {
    displayName: "Ringworm (Tinea)",
    description:
      "A highly contagious fungal infection (not a worm) causing circular, scaly rashes. Prevalent in Kenya's warm humid regions and common among schoolchildren.",
    treatments: [
      "Apply clotrimazole or miconazole antifungal cream twice daily for 2–4 weeks (widely available at Kenyan pharmacies)",
      "Keep the affected skin area clean and completely dry after bathing",
      "For scalp ringworm, use selenium sulphide shampoo available at larger pharmacies in Nairobi and Mombasa",
      "Oral antifungal medication (fluconazole or griseofulvin) may be prescribed for severe or widespread cases",
    ],
    prevention: [
      "Do not share personal items like combs, towels, or clothing",
      "Keep skin dry, especially in humid coastal areas like Mombasa and Malindi",
      "Treat pets if they show signs of skin infection — ringworm spreads from animals",
      "Wash clothes and bedding regularly in hot water",
    ],
    severityLabel: "Mild (Highly Contagious)",
  },
  psoriasis: {
    displayName: "Psoriasis",
    description:
      "A chronic autoimmune condition causing rapid skin cell build-up, resulting in thick, scaly, silvery plaques. Often triggered by stress, infection, or certain medications.",
    treatments: [
      "Use topical corticosteroids prescribed by a dermatologist at Nairobi or Mombasa referral hospitals",
      "Coal tar preparations help reduce scaling and inflammation (available at major Kenyan pharmacies)",
      "Moisturise heavily with emollient creams to reduce dryness and cracking",
      "Phototherapy (UV light treatment) is available at Kenyatta National Hospital dermatology department",
      "Discuss systemic treatments like methotrexate with a specialist for severe cases",
    ],
    prevention: [
      "Manage stress through exercise, rest, and community support networks",
      "Avoid known triggers such as skin injuries, infections, and certain medications",
      "Maintain a healthy diet and avoid excessive alcohol consumption",
      "Attend regular dermatology follow-up appointments at your nearest referral hospital",
    ],
    severityLabel: "Chronic — Specialist Care Needed",
  },
  scabies: {
    displayName: "Scabies",
    description:
      "A highly contagious skin infestation caused by the Sarcoptes scabiei mite, causing intense itching especially at night. Spreads through prolonged skin-to-skin contact.",
    treatments: [
      "Apply permethrin 5% cream from neck to toes, leave overnight, then wash off — available at most Kenyan county pharmacies",
      "Treat all household members and close contacts simultaneously to prevent reinfection",
      "Wash all clothes and bedding in hot water (≥60°C) and dry in direct sunlight",
      "Antihistamines (chlorphenamine) help relieve severe itching — widely available OTC",
      "If permethrin is unavailable, benzyl benzoate lotion 25% is a common alternative at rural health centres",
    ],
    prevention: [
      "Avoid prolonged skin-to-skin contact with infected individuals",
      "Do not share bedding, towels, or clothing with someone who has scabies",
      "Seek early treatment at your nearest Community Health Centre to prevent spread within households",
      "Practice good hygiene and regular handwashing",
    ],
    severityLabel: "Contagious — Treat Entire Household",
  },
};
