import Time "mo:core/Time";

module {
  /// The 5 skin diseases assessed by the checker
  public type Disease = {
    #acne;
    #eczema;
    #ringworm;
    #psoriasis;
    #scabies;
  };

  /// Input from the user for a symptom assessment
  public type AssessmentInput = {
    bodyAreas : [Text];   // e.g. ["face", "neck", "back"]
    duration  : Nat;      // weeks 1-12
    severity  : Nat;      // 1-10
    itching   : Nat;      // 1-10
    age       : Nat;      // 1-120
    gender    : Text;     // "male" | "female" | "other"
    region    : Text;     // e.g. "Nairobi", "Mombasa", ...
    fever     : Bool;
  };

  /// Probability score for a single disease (0-100)
  public type DiseaseScore = {
    disease : Text;   // disease name
    score   : Nat;    // 0-100
  };

  /// Full assessment result returned to callers
  public type AssessmentResult = {
    scores     : [DiseaseScore];  // all 5 disease scores
    topDisease : Text;            // name of highest-scoring disease
    confidence : Nat;             // confidence % (0-100)
  };

  /// Anonymous record stored in canister state (no PII)
  public type AssessmentRecord = {
    bodyAreas : [Text];
    region    : Text;
    scores    : [DiseaseScore];
    timestamp : Time.Time;
  };

  /// Model metadata returned by the info query
  public type ModelInfo = {
    algorithm : Text;
    version   : Text;
    diseases  : [Text];
  };
};
