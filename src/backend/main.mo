import List "mo:core/List";
import Types "types/symptom-checker";
import SymptomCheckerMixin "mixins/symptom-checker-api";

actor {
  let assessments = List.empty<Types.AssessmentRecord>();
  include SymptomCheckerMixin(assessments);
};
