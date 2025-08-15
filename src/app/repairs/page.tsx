'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { 
  PlusIcon,
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline'
import { RepairData, statusLabels } from '@/lib/types'
import { formatDate, formatCurrency, getStatusBadgeClasses } from '@/lib/utils'

export default function RepairsPage() {
  const [repairs, setRepairs] = useState<RepairData[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')

  useEffect(() => {
    fetchRepairs()
  }, [])

  const fetchRepairs = async () => {
    try {
      const response = await fetch('/api/repairs')
      if (response.ok) {
        const data = await response.json()
        setRepairs(data)
      }
    } catch (error) {
      console.error('Error fetching repairs:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredRepairs = repairs.filter(repair => {
    const matchesSearch = searchTerm === '' || 
      repair.customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repair.device?.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repair.device?.model.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = selectedStatus === 'all' || repair.status === selectedStatus

    return matchesSearch && matchesStatus
  })

  const statusCounts = {
    all: repairs.length,
    PENDING: repairs.filter(r => r.status === 'PENDING').length,
    IN_PROGRESS: repairs.filter(r => r.status === 'IN_PROGRESS').length,
    WAITING_PARTS: repairs.filter(r => r.status === 'WAITING_PARTS').length,
    COMPLETED: repairs.filter(r => r.status === 'COMPLETED').length,
  }
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <Link href="/" className="text-blue-600 hover:text-blue-800">
                ← กลับหน้าหลัก
              </Link>
              <h1 className="text-2xl font-bold text-gray-900 mt-2">
                จัดการการซ่อม
              </h1>
            </div>
            <Link
              href="/repairs/new"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              รับงานซ่อมใหม่
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="ค้นหาด้วยชื่อลูกค้า, เลขที่ซ่อม, หรือรุ่นเครื่อง..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            <AdjustmentsHorizontalIcon className="h-5 w-5 mr-2" />
            ตัวกรอง
          </button>
        </div>

        {/* Status Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { name: 'ทั้งหมด', count: 0, active: true },
                { name: 'รอดำเนินการ', count: 0 },
                { name: 'กำลังซ่อม', count: 0 },
                { name: 'รออะไหล่', count: 0 },
                { name: 'เสร็จสิ้น', count: 0 },
              ].map((tab) => (
                <button
                  key={tab.name}
                  className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    tab.active
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                  <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Empty State */}
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">ยังไม่มีงานซ่อม</h3>
          <p className="mt-1 text-sm text-gray-500">
            เริ่มต้นด้วยการรับงานซ่อมใหม่
          </p>
          <div className="mt-6">
            <Link
              href="/repairs/new"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              รับงานซ่อมใหม่
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
