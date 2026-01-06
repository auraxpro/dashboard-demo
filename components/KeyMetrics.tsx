interface MetricCardProps {
  title: string
  value: string
  change: string
}

function MetricCard({ title, value, change }: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="text-sm text-gray-600 mb-2">{title}</div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-gray-900">{value}</span>
        <span className="text-sm font-semibold text-green-600">{change}</span>
      </div>
    </div>
  )
}

export default function KeyMetrics() {
  const metrics = [
    { title: 'Records Updated', value: '80K', change: '+32%' },
    { title: 'Correction', value: '100K', change: '+32%' },
    { title: 'Enrichment', value: '50K', change: '+32%' },
    { title: 'Formatting', value: '57K', change: '+32%' },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric) => (
        <MetricCard
          key={metric.title}
          title={metric.title}
          value={metric.value}
          change={metric.change}
        />
      ))}
    </div>
  )
}

