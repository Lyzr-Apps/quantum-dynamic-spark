'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import { type Case } from '@/types/medical'

interface DashboardProps {
  cases: Case[]
  onNewCase: () => void
  onSelectCase: (caseData: Case) => void
}

export function Dashboard({ cases, onNewCase, onSelectCase }: DashboardProps) {
  const totalCases = cases.length
  const pendingCases = cases.filter(c => c.status === 'pending').length
  const highRiskCases = cases.filter(c => (c.score ?? 0) < 4).length
  const averageScore = totalCases > 0 ? (cases.reduce((sum, c) => sum + (c.score ?? 0), 0) / totalCases).toFixed(1) : '0'

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scored': return 'bg-green-50 text-green-700'
      case 'analyzed': return 'bg-blue-50 text-blue-700'
      case 'pending': return 'bg-yellow-50 text-yellow-700'
      default: return 'bg-gray-50 text-gray-700'
    }
  }

  const getScoreBadgeColor = (score?: number) => {
    if (!score) return 'bg-gray-100 text-gray-700'
    if (score >= 8) return 'bg-green-100 text-green-700'
    if (score >= 5) return 'bg-yellow-100 text-yellow-700'
    return 'bg-red-100 text-red-700'
  }

  return (
    <div className="p-8 space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Cases</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{totalCases}</p>
            </div>
            <FileText size={32} className="text-blue-500 opacity-20" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pending Reviews</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{pendingCases}</p>
            </div>
            <Clock size={32} className="text-yellow-500 opacity-20" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Average Score</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{averageScore}</p>
            </div>
            <CheckCircle size={32} className="text-green-500 opacity-20" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">High-Risk Cases</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{highRiskCases}</p>
            </div>
            <AlertCircle size={32} className="text-red-500 opacity-20" />
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4">
        <Button onClick={onNewCase} className="bg-blue-600 hover:bg-blue-700 gap-2">
          <FileText size={18} />
          Start New Analysis
        </Button>
      </div>

      {/* Recent Cases Table */}
      <Card className="overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900">Recent Cases</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Case ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Client Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Upload Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Score</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {cases.map(caseItem => (
                <tr key={caseItem.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{caseItem.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{caseItem.clientName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{caseItem.uploadDate}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(caseItem.status)}`}>
                      {caseItem.status.charAt(0).toUpperCase() + caseItem.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {caseItem.score !== undefined ? (
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getScoreBadgeColor(caseItem.score)}`}>
                        {caseItem.score.toFixed(1)}
                      </span>
                    ) : (
                      <span className="text-gray-500 text-sm">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <Button
                      onClick={() => onSelectCase(caseItem)}
                      variant="outline"
                      className="text-xs"
                    >
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
