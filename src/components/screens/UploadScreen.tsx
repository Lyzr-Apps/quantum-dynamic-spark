'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Upload, File, X, Loader } from 'lucide-react'
import { type Case, type MedicalAnalysis, type UploadedFile } from '@/types/medical'

interface UploadScreenProps {
  onAnalysisComplete: (analysis: MedicalAnalysis, caseData: Case) => void
  onCancel: () => void
}

export function UploadScreen({ onAnalysisComplete, onCancel }: UploadScreenProps) {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [clientName, setClientName] = useState('')
  const [caseId, setCaseId] = useState(`UW-2024-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('')
    const selectedFiles = e.currentTarget.files
    if (!selectedFiles) return

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i]

      if (file.size > 10 * 1024 * 1024) {
        setError('File exceeds 10MB limit. Please compress and retry')
        return
      }

      if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
        setError('Only PDF, JPG, and PNG files are supported')
        return
      }

      const uploadedFile: UploadedFile = {
        id: Math.random().toString(36),
        name: file.name,
        size: file.size,
        type: file.type
      }

      setFiles(prev => [...prev, uploadedFile])
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const droppedFiles = e.dataTransfer.files
    const input = document.createElement('input')
    input.type = 'file'
    input.files = droppedFiles

    const event = new Event('change', { bubbles: true })
    Object.defineProperty(event, 'target', { value: input, enumerable: true })
    handleFileSelect(event as unknown as React.ChangeEvent<HTMLInputElement>)
  }

  const removeFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id))
  }

  const handleAnalyze = async () => {
    if (!clientName.trim()) {
      setError('Please enter client name')
      return
    }

    if (files.length === 0) {
      setError('Please upload at least one document')
      return
    }

    setLoading(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('client_name', clientName)
      formData.append('case_id', caseId)

      const response = await fetch('/api/agent', {
        method: 'POST',
        body: JSON.stringify({
          message: `Analyze these medical documents for client ${clientName}. Extract medical history, conditions, risk factors, treatments, and provide comprehensive assessment.`,
          agent_id: '691efa84f3f94aa90af90dcd',
          user_id: 'user-1',
          session_id: `session-${caseId}`
        }),
        headers: { 'Content-Type': 'application/json' }
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error_message || 'Analysis failed')
      }

      const analysisData = result.response
      const caseData: Case = {
        id: caseId,
        clientName,
        uploadDate: new Date().toISOString().split('T')[0],
        status: 'analyzed',
        documents: [],
        createdAt: new Date().toISOString().split('T')[0]
      }

      onAnalysisComplete(analysisData as MedicalAnalysis, caseData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze documents. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">New Case - Upload Medical Documents</h2>
        <p className="text-gray-600 mt-2">Upload medical records, test results, and other relevant documents for analysis</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Upload Area */}
        <div className="col-span-2 space-y-6">
          <Card className="p-8 border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors cursor-pointer" onDragOver={handleDragOver} onDrop={handleDrop}>
            <label className="cursor-pointer block">
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileSelect}
                className="hidden"
              />
              <div className="text-center">
                <Upload size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900">Drag and drop documents here</h3>
                <p className="text-gray-600 text-sm mt-2">or click to select files</p>
                <p className="text-gray-500 text-xs mt-4">Supported formats: PDF, JPG, PNG | Max file size: 10MB</p>
              </div>
            </label>
          </Card>

          {/* Uploaded Files */}
          {files.length > 0 && (
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Uploaded Files ({files.length})</h3>
              <div className="space-y-3">
                {files.map(file => (
                  <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <File size={20} className="text-blue-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{file.name}</p>
                        <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFile(file.id)}
                      className="p-1 hover:bg-gray-200 rounded transition-colors"
                    >
                      <X size={18} className="text-gray-600" />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}
        </div>

        {/* Case Details */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Case Details</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Client Name</label>
                <Input
                  type="text"
                  value={clientName}
                  onChange={e => setClientName(e.target.value)}
                  placeholder="Enter client name"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Case ID</label>
                <Input
                  type="text"
                  value={caseId}
                  onChange={e => setCaseId(e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Upload Date</span>
                    <span className="text-gray-900 font-medium">{new Date().toISOString().split('T')[0]}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Documents</span>
                    <span className="text-gray-900 font-medium">{files.length}</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={handleAnalyze}
              disabled={loading || files.length === 0 || !clientName.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700 gap-2"
            >
              {loading ? (
                <>
                  <Loader size={18} className="animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Upload size={18} />
                  Analyze Documents
                </>
              )}
            </Button>
            <Button
              onClick={onCancel}
              disabled={loading}
              variant="outline"
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
