'use client'

import { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import DataStatusCard from './DataStatusCard'
import DataScoreCard from './DataScoreCard'
import TimePeriodSelector from './TimePeriodSelector'
import KeyMetrics from './KeyMetrics'
import RecentChanges from './RecentChanges'

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<'7' | '30' | '90'>('30')

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex flex-col lg:flex-row">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">Visualize everything thats your need</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <DataStatusCard />
            <DataScoreCard />
          </div>

          <div className="mb-6">
            <TimePeriodSelector
              selectedPeriod={selectedPeriod}
              onSelectPeriod={setSelectedPeriod}
            />
          </div>

          <div className="mb-6">
            <KeyMetrics />
          </div>

          <div>
            <RecentChanges />
          </div>
        </main>
      </div>
    </div>
  )
}

