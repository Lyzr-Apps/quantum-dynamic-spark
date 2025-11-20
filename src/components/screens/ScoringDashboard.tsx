'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Download, Printer, TrendingUp } from 'lucide-react'
import { type Case, type FeasibilityScore, type MedicalAnalysis } from '@/types/medical'

interface ScoringDashboardProps {
  score: FeasibilityScore
  case: Case
  analysis?: MedicalAnalysis | null
  onBack: () => void
}

export function ScoringDashboard({
  score,
  case: caseData,
  analysis,
  onBack
}: ScoringDashboardProps) {
  const getRiskCategoryColor = (category: string) => {
    switch (category) {
      case 'Low Risk': return 'from-green-500 to-green-600'
      case 'Medium Risk': return 'from-yellow-500 to-yellow-600'
      case 'High Risk': return 'from-red-500 to-red-600'
      default: return 'from-gray-500 to-gray-600'
    }
  }

  const getRiskBadgeColor = (category: string) => {
    switch (category) {
      case 'Low Risk': return 'bg-green-100 text-green-800'
      case 'Medium Risk': return 'bg-yellow-100 text-yellow-800'
      case 'High Risk': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const calculateGaugeRotation = (score: number) => {
    return (score / 10) * 180 - 90
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Feasibility Score Assessment</h2>
            <p className="text-gray-600 text-sm mt-1">Case {caseData.id} - {caseData.clientName}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" size="sm">
            <Download size={16} />
            Export
          </Button>
          <Button variant="outline" className="gap-2" size="sm">
            <Printer size={16} />
            Print
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Score Gauge */}
        <div className="col-span-2">
          <Card className="p-12">
            <div className="flex flex-col items-center">
              <div className="relative w-80 h-80 mb-8">
                <svg viewBox="0 0 200 120" className="w-full h-full">
                  {/* Background gauge */}
                  <path
                    d="M 20 100 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />

                  {/* Green section (0-4) */}
                  <path
                    d="M 20 100 A 80 80 0 0 1 76.4 36.8"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />

                  {/* Yellow section (4-7) */}
                  <path
                    d="M 76.4 36.8 A 80 80 0 0 1 145.9 38.5"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />

                  {/* Red section (7-10) */}
                  <path
                    d="M 145.9 38.5 A 80 80 0 0 1 180 100"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="20"
                    strokeLinecap="round"
                  />

                  {/* Needle */}
                  <g transform={`rotate(${calculateGaugeRotation(score.overall_feasibility_score)} 100 100)`}>
                    <line
                      x1="100"
                      y1="100"
                      x2="100"
                      y2="30"
                      stroke="#374151"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <circle cx="100" cy="100" r="8" fill="#374151" />
                  </g>

                  {/* Labels */}
                  <text x="25" y="115" fontSize="12" fill="#6b7280" textAnchor="middle">0</text>
                  <text x="100" y="25" fontSize="12" fill="#6b7280" textAnchor="middle">5</text>
                  <text x="175" y="115" fontSize="12" fill="#6b7280" textAnchor="middle">10</text>
                </svg>

                {/* Score Display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-5xl font-bold text-gray-900">
                    {score.overall_feasibility_score.toFixed(1)}
                  </div>
                  <div className={`mt-4 px-4 py-2 rounded-full text-sm font-semibold ${getRiskBadgeColor(score.risk_category)}`}>
                    {score.risk_category}
                  </div>
                </div>
              </div>

              {/* Risk Category Info */}
              <div className="text-center mt-4">
                <p className="text-gray-600 text-sm">
                  {score.risk_category === 'Low Risk' && 'Low complexity with manageable risk factors'}
                  {score.risk_category === 'Medium Risk' && 'Moderate complexity requiring standard monitoring'}
                  {score.risk_category === 'High Risk' && 'High complexity requiring enhanced underwriting'}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Key Metrics */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Score Breakdown</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-700">Medical Complexity</p>
                  <span className="text-lg font-bold text-gray-900">{score.score_breakdown.medical_complexity_score}/10</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500"
                    style={{ width: `${(score.score_breakdown.medical_complexity_score / 10) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-700">Treatment Cost Risk</p>
                  <span className="text-lg font-bold text-gray-900">{score.score_breakdown.treatment_cost_risk_score}/10</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-orange-500"
                    style={{ width: `${(score.score_breakdown.treatment_cost_risk_score / 10) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-700">Long-term Risk</p>
                  <span className="text-lg font-bold text-gray-900">{score.score_breakdown.long_term_risk_score}/10</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500"
                    style={{ width: `${(score.score_breakdown.long_term_risk_score / 10) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-gray-900 mb-4">Metadata</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Scoring Date</span>
                <span className="text-gray-900 font-medium">{score.scoring_date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Processing Time</span>
                <span className="text-gray-900 font-medium">{score.metadata.processing_time}ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Confidence Level</span>
                <span className="text-gray-900 font-medium">{Math.round(score.metadata.confidence_level * 100)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Method</span>
                <span className="text-gray-900 font-medium text-xs">{score.metadata.scoring_method}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Justification and Recommendations */}
      <div className="grid grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Scoring Justification</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Summary</h4>
              <p className="text-sm text-gray-700 leading-relaxed">{score.score_justification.summary}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Key Factors</h4>
              <ul className="space-y-1">
                {score.score_justification.key_factors.slice(0, 4).map((factor, i) => (
                  <li key={i} className="text-sm text-gray-700 flex gap-2">
                    <span className="text-blue-600">•</span>
                    {factor}
                  </li>
                ))}
              </ul>
            </div>

            {score.score_justification.primary_risk_areas.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-red-700 mb-2">Primary Risk Areas</h4>
                <ul className="space-y-1">
                  {score.score_justification.primary_risk_areas.slice(0, 3).map((risk, i) => (
                    <li key={i} className="text-sm text-gray-700 flex gap-2">
                      <span className="text-red-600">•</span>
                      {risk}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {score.score_justification.mitigating_factors.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-green-700 mb-2">Mitigating Factors</h4>
                <ul className="space-y-1">
                  {score.score_justification.mitigating_factors.slice(0, 3).map((factor, i) => (
                    <li key={i} className="text-sm text-gray-700 flex gap-2">
                      <span className="text-green-600">•</span>
                      {factor}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Underwriting Recommendations</h3>
          <div className="space-y-4">
            {score.underwriting_actions.immediate_actions.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-orange-700 mb-2">Immediate Actions</h4>
                <ul className="space-y-1">
                  {score.underwriting_actions.immediate_actions.map((action, i) => (
                    <li key={i} className="text-sm text-gray-700 flex gap-2">
                      <span className="text-orange-600">•</span>
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {score.score_justification.underwriting_recommendations.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-blue-700 mb-2">Recommendations</h4>
                <ul className="space-y-1">
                  {score.score_justification.underwriting_recommendations.slice(0, 4).map((rec, i) => (
                    <li key={i} className="text-sm text-gray-700 flex gap-2">
                      <span className="text-blue-600">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {score.underwriting_actions.follow_up_required && (
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg mt-4">
                <p className="text-sm font-medium text-yellow-900">Follow-up Required</p>
                <p className="text-xs text-yellow-700 mt-1">{score.underwriting_actions.follow_up_timeline}</p>
              </div>
            )}

            {score.underwriting_actions.additional_documentation_needed.length > 0 && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg mt-4">
                <p className="text-sm font-medium text-blue-900">Additional Documentation</p>
                <ul className="text-xs text-blue-700 mt-2 space-y-1">
                  {score.underwriting_actions.additional_documentation_needed.map((doc, i) => (
                    <li key={i}>- {doc}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 justify-center">
        <Button variant="outline" className="gap-2">
          <TrendingUp size={18} />
          Generate New Score
        </Button>
        <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
          Save to History
        </Button>
      </div>
    </div>
  )
}
