import Types "../types/symptom-checker";

module {
  /// Compute disease probability scores for the given input.
  /// Returns all 5 DiseaseScore entries plus the top disease name and confidence.
  public func score(input : Types.AssessmentInput) : Types.AssessmentResult {
    // --- ACNE ---
    var acne : Nat = 0;
    for (area in input.bodyAreas.values()) {
      let a = area.toLower();
      if (a == "face" or a == "neck" or a == "back") { acne += 20 };
    };
    if (input.age >= 12 and input.age <= 30) { acne += 25 }
    else if (input.age >= 31 and input.age <= 40) { acne += 10 };
    if (input.itching >= 1 and input.itching <= 3) { acne += 20 }
    else if (input.itching >= 4 and input.itching <= 6) { acne += 5 }
    else if (input.itching >= 7) { if (acne >= 10) { acne -= 10 } else { acne := 0 } };
    if (not input.fever) { acne += 15 };
    if (input.severity >= 4 and input.severity <= 6) { acne += 10 };

    // --- ECZEMA ---
    var eczema : Nat = 0;
    for (area in input.bodyAreas.values()) {
      let a = area.toLower();
      if (a == "arms" or a == "legs" or a == "face") { eczema += 20 };
    };
    if (input.itching >= 7) { eczema += 30 }
    else if (input.itching >= 4) { eczema += 15 };
    if (input.duration >= 4) { eczema += 20 };
    if (input.fever) { eczema += 10 };
    if (input.severity >= 6) { eczema += 15 };

    // --- RINGWORM ---
    var ringworm : Nat = 0;
    if (input.bodyAreas.size() > 0) { ringworm += 15 };
    if (input.itching >= 4 and input.itching <= 7) { ringworm += 25 }
    else if (input.itching >= 8) { ringworm += 10 };
    if (input.duration >= 1 and input.duration <= 6) { ringworm += 20 };
    let reg = input.region.toLower();
    if (reg == "kisumu") { ringworm += 20 }
    else if (reg == "mombasa" or reg == "malindi") { ringworm += 15 };
    if (input.fever) { ringworm += 10 };

    // --- PSORIASIS ---
    var psoriasis : Nat = 0;
    for (area in input.bodyAreas.values()) {
      let a = area.toLower();
      if (a == "elbows_knees" or a == "scalp") { psoriasis += 25 };
    };
    if (input.itching >= 3 and input.itching <= 6) { psoriasis += 20 };
    if (input.duration >= 8) { psoriasis += 25 };
    if (not input.fever) { psoriasis += 15 };
    if (input.age >= 20) { psoriasis += 10 };

    // --- SCABIES ---
    var scabies : Nat = 0;
    for (area in input.bodyAreas.values()) {
      let a = area.toLower();
      if (a == "fingers_wrists") { scabies += 30 };
    };
    if (input.itching >= 8) { scabies += 35 };
    if (reg == "nairobi") { scabies += 15 };
    if (input.fever) { scabies += 10 };
    if (input.severity >= 5) { scabies += 10 };

    // Normalize to percentages
    let total = acne + eczema + ringworm + psoriasis + scabies;
    let safeTotal = if (total == 0) 1 else total;

    let acnePct     = acne     * 100 / safeTotal;
    let eczemaPct   = eczema   * 100 / safeTotal;
    let ringwormPct = ringworm * 100 / safeTotal;
    let psoriasisPct = psoriasis * 100 / safeTotal;
    let scabiesPct  = scabies  * 100 / safeTotal;

    let scores : [Types.DiseaseScore] = [
      { disease = "acne";      score = acnePct },
      { disease = "eczema";    score = eczemaPct },
      { disease = "ringworm";  score = ringwormPct },
      { disease = "psoriasis"; score = psoriasisPct },
      { disease = "scabies";   score = scabiesPct },
    ];

    // Find top disease
    var topName  = "acne";
    var topScore = acnePct;
    if (eczemaPct   > topScore) { topScore := eczemaPct;    topName := "eczema" };
    if (ringwormPct > topScore) { topScore := ringwormPct;  topName := "ringworm" };
    if (psoriasisPct > topScore) { topScore := psoriasisPct; topName := "psoriasis" };
    if (scabiesPct  > topScore) { topScore := scabiesPct;   topName := "scabies" };

    { scores; topDisease = topName; confidence = topScore };
  };

  /// Return static model metadata.
  public func modelInfo() : Types.ModelInfo {
    {
      algorithm = "Symptom Weighted Scoring v1.0";
      version   = "1.0.0";
      diseases  = ["acne", "eczema", "ringworm", "psoriasis", "scabies"];
    };
  };
};
