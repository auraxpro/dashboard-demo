'use client'

function CircularProgress({
  value,
  maxValue,
  color,
  size = 160,
  strokeWidth = 20,
  className = '',
}: {
  value: number
  maxValue: number
  color: string
  size?: number
  strokeWidth?: number
  className?: string
}) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / maxValue) * circumference

  return (
    <svg
      width={size}
      height={size}
      className={`transform -rotate-90 ${className}`}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="transparent"
        strokeWidth={strokeWidth}
        fill="none"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function DataScoreCard() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Data Score</h3>
        <button className="text-gray-400 hover:text-gray-600">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>
      </div>

      <div className="flex items-center justify-center gap-8 flex-wrap">
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Before arc - INSIDE ring with soft color */}
          <div className="absolute">
            <CircularProgress
              value={75}
              maxValue={100}
              color="#E9D5FF"
              size={120}
              strokeWidth={10}
            />
          </div>
          {/* After arc - OUTSIDE ring with current color */}
          <div className="absolute">
            <CircularProgress
              value={50}
              maxValue={100}
              color="#9333EA"
              size={160}
              strokeWidth={12}
            />
          </div>
          {/* Center text */}
          <div className="relative z-10 text-center">
            <div className="text-4xl font-bold text-gray-900">50</div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-purple-200"></div>
            <div>
              <div className="text-sm text-gray-600">Before</div>
              <div className="text-lg font-semibold text-gray-900">75</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-purple-600"></div>
            <div>
              <div className="text-sm text-gray-600">After</div>
              <div className="text-lg font-semibold text-gray-900">50</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

