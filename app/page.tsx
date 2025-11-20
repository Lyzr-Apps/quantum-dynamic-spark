'use client'

import { useState } from 'react'
import { Dashboard } from '@/components/screens/Dashboard'
import { UploadScreen } from '@/components/screens/UploadScreen'
import { AnalysisResultsScreen } from '@/components/screens/AnalysisResultsScreen'
import { ScoringDashboard } from '@/components/screens/ScoringDashboard'
import { CaseHistoryScreen } from '@/components/screens/CaseHistoryScreen'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header } from '@/components/layout/Header'
import { type MedicalAnalysis, type FeasibilityScore, type Case } from '@/types/medical'

export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState<'dashboard' | 'upload' | 'analysis' | 'scoring' | 'history'>('dashboard')
  const [currentCase, setCurrentCase] = useState<Case | null>(null)
  const [analysisReport, setAnalysisReport] = useState<MedicalAnalysis | null>(null)
  const [scoringReport, setScoringReport] = useState<FeasibilityScore | null>(null)
  const [cases, setCases] = useState<Case[]>([
    {
      id: 'UW-2024-001',
      clientName: 'John Doe',
      uploadDate: '2024-01-15',
      status: 'scored',
      score: 8.5,
      documents: [],
      createdAt: '2024-01-15'
    },
    {
      id: 'UW-2024-002',
      clientName: 'Jane Smith',
      uploadDate: '2024-01-14',
      status: 'analyzed',
      score: 6.2,
      documents: [],
      createdAt: '2024-01-14'
    },
    {
      id: 'UW-2024-003',
      clientName: 'Robert Johnson',
      uploadDate: '2024-01-13',
      status: 'pending',
      score: 4.1,
      documents: [],
      createdAt: '2024-01-13'
    }
  ])

  const handleNewCase = () => {
    setCurrentCase(null)
    setAnalysisReport(null)
    setScoringReport(null)
    setCurrentScreen('upload')
  }

  const handleCaseSelect = (caseData: Case) => {
    setCurrentCase(caseData)
    setCurrentScreen('analysis')
  }

  const handleAnalysisComplete = (analysis: MedicalAnalysis, caseData: Case) => {
    setAnalysisReport(analysis)
    setCurrentCase({
      ...caseData,
      status: 'analyzed',
      score: caseData.score
    })
    setCases(cases.map(c => c.id === caseData.id ? { ...c, status: 'analyzed' } : c))
    setCurrentScreen('analysis')
  }

  const handleScoringComplete = (score: FeasibilityScore, caseId: string) => {
    setScoringReport(score)
    setCases(cases.map(c => c.id === caseId ? { ...c, status: 'scored', score: score.overall_feasibility_score } : c))
    setCurrentScreen('scoring')
  }

  const handleNavigate = (screen: 'dashboard' | 'upload' | 'analysis' | 'scoring' | 'history') => {
    setCurrentScreen(screen)
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentScreen={currentScreen} onNavigate={handleNavigate} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onNewCase={handleNewCase} />
        <main className="flex-1 overflow-y-auto">
          {currentScreen === 'dashboard' && (
            <Dashboard cases={cases} onNewCase={handleNewCase} onSelectCase={handleCaseSelect} />
          )}
          {currentScreen === 'upload' && (
            <UploadScreen
              onAnalysisComplete={handleAnalysisComplete}
              onCancel={() => setCurrentScreen('dashboard')}
            />
          )}
          {currentScreen === 'analysis' && analysisReport && currentCase && (
            <AnalysisResultsScreen
              analysis={analysisReport}
              case={currentCase}
              onScoringComplete={handleScoringComplete}
              onBack={() => setCurrentScreen('dashboard')}
            />
          )}
          {currentScreen === 'scoring' && scoringReport && currentCase && (
            <ScoringDashboard
              score={scoringReport}
              case={currentCase}
              analysis={analysisReport}
              onBack={() => setCurrentScreen('dashboard')}
            />
          )}
          {currentScreen === 'history' && (
            <CaseHistoryScreen cases={cases} onSelectCase={handleCaseSelect} />
          )}
        </main>
      </div>
    </div>
  )
}
