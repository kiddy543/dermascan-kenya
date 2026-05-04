import List "mo:core/List";
import Types "../types/symptom-checker";
import Time "mo:core/Time";
import SymptomLib "../lib/symptom-checker";

mixin (assessments : List.List<Types.AssessmentRecord>) {
  /// Run the scoring engine and persist the result anonymously.
  public func assess(input : Types.AssessmentInput) : async Types.AssessmentResult {
    let result = SymptomLib.score(input);
    let record : Types.AssessmentRecord = {
      bodyAreas = input.bodyAreas;
      region    = input.region;
      scores    = result.scores;
      timestamp = Time.now();
    };
    assessments.add(record);
    result;
  };

  /// Return the total number of assessments stored.
  public query func assessmentCount() : async Nat {
    assessments.size();
  };

  /// Return model metadata (algorithm name, version, diseases covered).
  public query func modelInfo() : async Types.ModelInfo {
    SymptomLib.modelInfo();
  };
};
