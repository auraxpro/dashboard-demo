'use client'

import { useState } from 'react'

interface ProgressBarProps {
  label: string
  beforeValue: number
  afterValue: number
}

function ProgressBar({ label, beforeValue, afterValue }: ProgressBarProps) {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <div className="flex gap-4 text-xs">
          <span className="text-gray-600">{beforeValue}%</span>
          <span className="text-gray-900 font-semibold">{afterValue}%</span>
        </div>
      </div>
      {/* Before bar - soft color */}
      <div className="mb-2">
        <div className="relative h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-purple-200 rounded-full flex items-center justify-end pr-1"
            style={{ width: `${beforeValue}%` }}
          >
            {beforeValue > 10 && (
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            )}
          </div>
        </div>
      </div>
      {/* After bar - current color */}
      <div>
        <div className="relative h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-purple-600 rounded-full flex items-center justify-end pr-1"
            style={{ width: `${afterValue}%` }}
          >
            {afterValue > 10 && (
              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DataStatusCard() {
  const [showMore, setShowMore] = useState(false)

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Data Status</h3>
      </div>

      <div className="mb-6">
        <ProgressBar label="Name" beforeValue={40} afterValue={70} />
        <ProgressBar label="Phone" beforeValue={40} afterValue={70} />
        <ProgressBar label="Organization" beforeValue={40} afterValue={70} />
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-purple-200"></div>
            <span className="text-gray-600">Before</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-purple-600"></div>
            <span className="text-gray-600">After</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => setShowMore(!showMore)}
          className="text-sm text-purple-600 hover:text-purple-700 flex items-center gap-1"
        >
          View more
          <svg
            className={`w-4 h-4 transition-transform ${showMore ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}

