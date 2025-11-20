export interface MedicalHistory {
  summary: string
  chronic_conditions: string[]
  past_events: string[]
  surgical_history: string[]
  family_history: string[]
  current_medications: string[]
}

export interface IdentifiedCondition {
  condition_name: string
  category: string
  severity: 'mild' | 'moderate' | 'severe'
  status: string
  onset_date?: string
  notes: string
}

export interface RiskFactor {
  factor: string
  category: string
  severity: 'low' | 'medium' | 'high'
  underwriting_relevance: string
  description: string
}

export interface TreatmentTimeline {
  date: string
  treatment_type: string
  description: string
  duration: string
  status: string
}

export interface DataQuality {
  confidence_level: number
  missing_information: string[]
  document_clarity: string
  notes: string
}

export interface Metadata {
  processing_time: number
  documents_processed: number
  extraction_method: string
  timestamp: string
}

export interface MedicalAnalysis {
  case_id: string
  client_name: string
  analysis_date: string
  medical_history: MedicalHistory
  identified_conditions: IdentifiedCondition[]
  risk_factors: RiskFactor[]
  treatment_timeline: TreatmentTimeline[]
  key_observations: string[]
  data_quality: DataQuality
  status: string
  error_message?: string
  metadata: Metadata
}

export interface ScoreBreakdown {
  medical_complexity_score: number
  medical_complexity_weight: number
  treatment_cost_risk_score: number
  treatment_cost_risk_weight: number
  long_term_risk_score: number
  long_term_risk_weight: number
  calculation_formula: string
}

export interface ScoreJustification {
  summary: string
  key_factors: string[]
  primary_risk_areas: string[]
  mitigating_factors: string[]
  underwriting_recommendations: string[]
  monitoring_conditions: string[]
}

export interface UnderwritingActions {
  immediate_actions: string[]
  follow_up_required: boolean
  follow_up_timeline: string
  additional_documentation_needed: string[]
}

export interface ScoringMetadata {
  processing_time: number
  scoring_method: string
  confidence_level: number
  timestamp: string
}

export interface FeasibilityScore {
  case_id: string
  client_name: string
  scoring_date: string
  overall_feasibility_score: number
  risk_category: 'Low Risk' | 'Medium Risk' | 'High Risk'
  risk_category_color: 'green' | 'yellow' | 'red'
  score_breakdown: ScoreBreakdown
  score_justification: ScoreJustification
  underwriting_actions: UnderwritingActions
  status: string
  error_message?: string
  metadata: ScoringMetadata
}

export interface Case {
  id: string
  clientName: string
  uploadDate: string
  status: 'pending' | 'analyzed' | 'scored'
  score?: number
  documents: File[]
  createdAt: string
}

export interface UploadedFile {
  id: string
  name: string
  size: number
  type: string
  preview?: string
}
