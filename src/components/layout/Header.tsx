'use client'

import { Plus, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  onNewCase: () => void
}

export function Header({ onNewCase }: HeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-8 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Medical Underwriting Platform</h2>
          <p className="text-sm text-gray-500 mt-1">Automated analysis and risk assessment</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
            <Bell size={20} className="text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <Button onClick={onNewCase} className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Plus size={18} />
            New Case
          </Button>
        </div>
      </div>
    </div>
  )
}
