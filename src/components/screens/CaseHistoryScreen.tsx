'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, TrendingUp, Calendar } from 'lucide-react'
import { useState } from 'react'
import { type Case } from '@/types/medical'

interface CaseHistoryScreenProps {
  cases: Case[]
  onSelectCase: (caseData: Case) => void
}

export function CaseHistoryScreen({ cases, onSelectCase }: CaseHistoryScreenProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'analyzed' | 'scored'>('all')

  const filteredCases = cases.filter(c => {
    const matchesSearch = c.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         c.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || c.status === filterStatus
    return matchesSearch && matchesStatus
  })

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
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Case History</h2>
        <p className="text-gray-600 text-sm mt-1">View and manage all analyzed cases</p>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-2">
            <label className="text-sm font-medium text-gray-700 block mb-2">Search Cases</label>
            <div className="relative">
              <Search size={18} className="absolute left-3 top-3 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by client name or case ID..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value as any)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="analyzed">Analyzed</option>
              <option value="scored">Scored</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Results</label>
            <div className="flex items-center justify-center h-10 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700">{filteredCases.length} cases</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Cases Grid */}
      {filteredCases.length > 0 ? (
        <div className="grid grid-cols-2 gap-6">
          {filteredCases.map(caseItem => (
            <Card key={caseItem.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{caseItem.clientName}</h3>
                  <p className="text-sm text-gray-500 mt-1">{caseItem.id}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(caseItem.status)}`}>
                  {caseItem.status.charAt(0).toUpperCase() + caseItem.status.slice(1)}
                </span>
              </div>

              <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 flex items-center gap-2">
                    <Calendar size={16} />
                    Upload Date
                  </span>
                  <span className="text-gray-900 font-medium">{caseItem.uploadDate}</span>
                </div>
                {caseItem.score !== undefined && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center gap-2">
                      <TrendingUp size={16} />
                      Score
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getScoreBadgeColor(caseItem.score)}`}>
                      {caseItem.score.toFixed(1)}
                    </span>
                  </div>
                )}
              </div>

              <Button
                onClick={() => onSelectCase(caseItem)}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                View Case Details
              </Button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <Search size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No cases found</h3>
          <p className="text-gray-600">Try adjusting your search filters or upload new documents</p>
        </Card>
      )}
    </div>
  )
}
