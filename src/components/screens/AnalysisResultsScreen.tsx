'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Download, Printer, Loader, AlertCircle, CheckCircle } from 'lucide-react'
import { type Case, type MedicalAnalysis, type FeasibilityScore } from '@/types/medical'

interface AnalysisResultsScreenProps {
  analysis: MedicalAnalysis
  case: Case
  onScoringComplete: (score: FeasibilityScore, caseId: string) => void
  onBack: () => void
}

export function AnalysisResultsScreen({
  analysis,
  case: caseData,
  onScoringComplete,
  onBack
}: AnalysisResultsScreenProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['medical-history', 'conditions']))
  const [loadingScore, setLoadingScore] = useState(false)
  const [scoreError, setScoreError] = useState('')

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(section)) {
      newExpanded.delete(section)
    } else {
      newExpanded.add(section)
    }
    setExpandedSections(newExpanded)
  }

  const handleGenerateScore = async () => {
    setLoadingScore(true)
    setScoreError('')

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        body: JSON.stringify({
          message: `Review this medical analysis and assign a 0-10 feasibility score based on underwriting criteria, risk factors, and medical complexity. Analysis: ${JSON.stringify(analysis)}`,
          agent_id: '691efaa97b839a90b35c31b8',
          user_id: 'user-1',
          session_id: `session-${caseData.id}`
        }),
        headers: { 'Content-Type': 'application/json' }
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error_message || 'Scoring failed')
      }

      const scoreData = result.response
      onScoringComplete(scoreData as FeasibilityScore, caseData.id)
    } catch (err) {
      setScoreError(err instanceof Error ? err.message : 'Failed to generate score. Please try again.')
    } finally {
      setLoadingScore(false)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe': return 'bg-red-100 text-red-800'
      case 'moderate': return 'bg-yellow-100 text-yellow-800'
      case 'mild': return 'bg-green-100 text-green-800'
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const ExpandableSection = ({ id, title, children }: any) => (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => toggleSection(id)}
        className="w-full px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between font-semibold text-gray-900"
      >
        {title}
        <span className={`transition-transform ${expandedSections.has(id) ? 'rotate-180' : ''}`}>▼</span>
      </button>
      {expandedSections.has(id) && (
        <div className="px-6 py-4 bg-white border-t border-gray-200">
          {children}
        </div>
      )}
    </div>
  )

  return (
    <div className="p-8 space-y-6">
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
            <h2 className="text-2xl font-bold text-gray-900">Analysis Results</h2>
            <p className="text-gray-600 text-sm mt-1">Case {caseData.id} - {caseData.clientName}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" size="sm">
            <Download size={16} />
            Export PDF
          </Button>
          <Button variant="outline" className="gap-2" size="sm">
            <Printer size={16} />
            Print
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Analysis */}
        <div className="col-span-2 space-y-6">
          {/* Medical History */}
          <ExpandableSection id="medical-history" title="Medical History">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Summary</h4>
                <p className="text-gray-700 text-sm leading-relaxed">{analysis.medical_history.summary}</p>
              </div>

              {analysis.medical_history.chronic_conditions.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Chronic Conditions</h4>
                  <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm">
                    {analysis.medical_history.chronic_conditions.map((condition, i) => (
                      <li key={i}>{condition}</li>
                    ))}
                  </ul>
                </div>
              )}

              {analysis.medical_history.current_medications.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Current Medications</h4>
                  <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm">
                    {analysis.medical_history.current_medications.map((med, i) => (
                      <li key={i}>{med}</li>
                    ))}
                  </ul>
                </div>
              )}

              {analysis.medical_history.family_history.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Family History</h4>
                  <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm">
                    {analysis.medical_history.family_history.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </ExpandableSection>

          {/* Identified Conditions */}
          <ExpandableSection id="conditions" title={`Identified Conditions (${analysis.identified_conditions.length})`}>
            <div className="space-y-4">
              {analysis.identified_conditions.map((condition, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">{condition.condition_name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{condition.category}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(condition.severity)}`}>
                      {condition.severity.charAt(0).toUpperCase() + condition.severity.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{condition.notes}</p>
                  <div className="flex gap-4 text-xs text-gray-600">
                    <span>Status: {condition.status}</span>
                    {condition.onset_date && <span>Onset: {condition.onset_date}</span>}
                  </div>
                </div>
              ))}
            </div>
          </ExpandableSection>

          {/* Risk Factors */}
          <ExpandableSection id="risk-factors" title={`Risk Factors (${analysis.risk_factors.length})`}>
            <div className="space-y-3">
              {analysis.risk_factors.map((risk, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{risk.factor}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(risk.severity)}`}>
                      {risk.severity.charAt(0).toUpperCase() + risk.severity.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{risk.category}</p>
                  <p className="text-sm text-gray-700">{risk.description}</p>
                  <p className="text-xs text-gray-600 mt-2">Relevance: {risk.underwriting_relevance}</p>
                </div>
              ))}
            </div>
          </ExpandableSection>

          {/* Treatment Timeline */}
          {analysis.treatment_timeline.length > 0 && (
            <ExpandableSection id="treatments" title={`Treatment Timeline (${analysis.treatment_timeline.length})`}>
              <div className="space-y-4">
                {analysis.treatment_timeline.map((treatment, i) => (
                  <div key={i} className="border-l-4 border-blue-500 pl-4 py-2">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-gray-900">{treatment.treatment_type}</h4>
                      <span className="text-xs text-gray-500">{treatment.date}</span>
                    </div>
                    <p className="text-sm text-gray-700">{treatment.description}</p>
                    <div className="flex gap-4 text-xs text-gray-600 mt-2">
                      <span>Duration: {treatment.duration}</span>
                      <span>Status: {treatment.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </ExpandableSection>
          )}

          {/* Key Observations */}
          {analysis.key_observations.length > 0 && (
            <ExpandableSection id="observations" title={`Key Observations (${analysis.key_observations.length})`}>
              <ul className="space-y-3">
                {analysis.key_observations.map((obs, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700">
                    <CheckCircle size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
                    {obs}
                  </li>
                ))}
              </ul>
            </ExpandableSection>
          )}
        </div>

        {/* Highlights Panel */}
        <div className="space-y-6">
          <Card className="p-6 bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-gray-900 mb-4">Analysis Highlights</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">Conditions Identified</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{analysis.identified_conditions.length}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">Risk Factors</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{analysis.risk_factors.length}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">Data Quality</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{Math.round(analysis.data_quality.confidence_level * 100)}%</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Critical Findings</h3>
            <div className="space-y-3">
              {analysis.risk_factors.filter(r => r.severity === 'high').slice(0, 3).map((risk, i) => (
                <div key={i} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm font-semibold text-red-900">{risk.factor}</p>
                  <p className="text-xs text-red-700 mt-1">{risk.description}</p>
                </div>
              ))}
              {analysis.risk_factors.filter(r => r.severity === 'high').length === 0 && (
                <p className="text-sm text-gray-600">No high-severity risk factors identified</p>
              )}
            </div>
          </Card>

          {scoreError && (
            <Card className="p-4 bg-red-50 border border-red-200">
              <p className="text-sm text-red-700">{scoreError}</p>
            </Card>
          )}

          <Button
            onClick={handleGenerateScore}
            disabled={loadingScore}
            className="w-full bg-blue-600 hover:bg-blue-700 gap-2"
          >
            {loadingScore ? (
              <>
                <Loader size={18} className="animate-spin" />
                Generating Score...
              </>
            ) : (
              <>
                <AlertCircle size={18} />
                Generate Feasibility Score
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
