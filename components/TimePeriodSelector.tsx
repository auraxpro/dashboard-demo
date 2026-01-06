'use client'

interface TimePeriodSelectorProps {
  selectedPeriod: '7' | '30' | '90'
  onSelectPeriod: (period: '7' | '30' | '90') => void
}

export default function TimePeriodSelector({
  selectedPeriod,
  onSelectPeriod,
}: TimePeriodSelectorProps) {
  const periods = [
    { value: '7' as const, label: '7 Days' },
    { value: '30' as const, label: '30 Days' },
    { value: '90' as const, label: '90 Days' },
  ]

  return (
    <div className="flex gap-2">
      {periods.map((period) => (
        <button
          key={period.value}
          onClick={() => onSelectPeriod(period.value)}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            selectedPeriod === period.value
              ? 'bg-purple-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          {period.label}
        </button>
      ))}
    </div>
  )
}

