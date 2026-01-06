'use client'

import { useState } from 'react'

interface ChangeRecord {
  id: number
  name: string
  email: string
  previousEmail: string
  newEmail: string
  avatar: string
  handle: string
}

const mockData: ChangeRecord[] = [
  {
    id: 1,
    name: 'Olivia Rhye',
    email: 'olivia@gmail.com',
    previousEmail: 'dstewart@gmail.com',
    newEmail: 'dstewart@hotmail.com',
    avatar: 'OR',
    handle: '@olivia',
  },
  {
    id: 2,
    name: 'Olivia Rhye',
    email: 'olivia@gmail.com',
    previousEmail: 'oldemail@gmail.com',
    newEmail: 'newemail@company.com',
    avatar: 'OR',
    handle: '@olivia',
  },
  {
    id: 3,
    name: 'Olivia Rhye',
    email: 'olivia@gmail.com',
    previousEmail: 'previous@email.com',
    newEmail: 'updated@email.com',
    avatar: 'OR',
    handle: '@olivia',
  },
  {
    id: 4,
    name: 'Olivia Rhye',
    email: 'olivia@gmail.com',
    previousEmail: 'old@email.com',
    newEmail: 'new@email.com',
    avatar: 'OR',
    handle: '@olivia',
  },
]

interface ProfileCardProps {
  record: ChangeRecord
  position: { x: number; y: number }
}

function ProfileCard({ record, position }: ProfileCardProps) {
  return (
    <div
      className="fixed bg-white rounded-xl shadow-xl p-6 w-80 z-50 border border-gray-200"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, -100%)',
        marginTop: '-10px',
      }}
    >
      <div className="flex flex-col items-center mb-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-2xl font-bold mb-4">
          {record.avatar}
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-1">
          {record.name}
        </h3>
      </div>
      <div className="space-y-3">
        <div>
          <span className="text-sm text-gray-500">Company</span>
          <p className="text-gray-900 font-medium">Acme corp</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Role</span>
          <p className="text-gray-900 font-medium">UI Designer</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Address</span>
          <p className="text-gray-900 font-medium">USA</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Email</span>
          <p className="text-gray-900 font-medium">{record.email}</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Phone</span>
          <p className="text-gray-900 font-medium">(202) 555-1234</p>
        </div>
      </div>
    </div>
  )
}

export default function RecentChanges() {
  const [hoveredRecord, setHoveredRecord] = useState<{
    record: ChangeRecord
    position: { x: number; y: number }
  } | null>(null)

  const handleNameHover = (
    e: React.MouseEvent<HTMLDivElement>,
    record: ChangeRecord
  ) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const tooltipWidth = 320 // w-80 = 320px
    let x = rect.left + rect.width / 2
    
    // Ensure tooltip doesn't go off-screen
    if (x - tooltipWidth / 2 < 10) {
      x = tooltipWidth / 2 + 10
    } else if (x + tooltipWidth / 2 > window.innerWidth - 10) {
      x = window.innerWidth - tooltipWidth / 2 - 10
    }
    
    setHoveredRecord({
      record,
      position: {
        x,
        y: rect.top,
      },
    })
  }

  const handleNameLeave = () => {
    setHoveredRecord(null)
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 relative">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          Recent Changes
        </h3>
        <p className="text-sm text-gray-600">Recent changes and the in</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                Name
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                Email
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                Previous email
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                New email
              </th>
            </tr>
          </thead>
          <tbody>
            {mockData.map((record) => (
              <tr
                key={record.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-4">
                  <div
                    className="flex items-center gap-3 cursor-pointer"
                    onMouseEnter={(e) => handleNameHover(e, record)}
                    onMouseLeave={handleNameLeave}
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-xs font-semibold">
                      {record.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {record.name}
                      </div>
                      <div className="text-xs text-gray-500">{record.handle}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-sm text-gray-700">
                  {record.email}
                </td>
                <td className="py-4 px-4 text-sm text-gray-700">
                  {record.previousEmail}
                </td>
                <td className="py-4 px-4 text-sm text-gray-900 font-medium">
                  {record.newEmail}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {hoveredRecord && (
        <ProfileCard
          record={hoveredRecord.record}
          position={hoveredRecord.position}
        />
      )}
    </div>
  )
}

