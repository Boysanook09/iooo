import Image from 'next/image'
import Link from 'next/link'
import { 
  WrenchScrewdriverIcon,
  ClipboardDocumentListIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  ChartBarIcon,
  CogIcon
} from '@heroicons/react/24/outline'

export default function Home() {
  const menuItems = [
    {
      title: 'การซ่อมใหม่',
      description: 'รับงานซ่อมเครื่องใช้ไฟฟ้าใหม่',
      icon: WrenchScrewdriverIcon,
      href: '/repairs/new',
      color: 'bg-blue-500'
    },
    {
      title: 'จัดการการซ่อม',
      description: 'ดูและจัดการงานซ่อมทั้งหมด',
      icon: ClipboardDocumentListIcon,
      href: '/repairs',
      color: 'bg-green-500'
    },
    {
      title: 'คิดเงิน/ใบเสร็จ',
      description: 'ระบบคิดเงินและออกใบเสร็จ',
      icon: CurrencyDollarIcon,
      href: '/billing',
      color: 'bg-yellow-500'
    },
    {
      title: 'ใบรับประกัน',
      description: 'จัดการใบรับประกันและใบรับรอง',
      icon: DocumentTextIcon,
      href: '/warranties',
      color: 'bg-purple-500'
    },
    {
      title: 'รายงาน',
      description: 'รายงานสรุปและสถิติการซ่อม',
      icon: ChartBarIcon,
      href: '/reports',
      color: 'bg-red-500'
    },
    {
      title: 'ตั้งค่าระบบ',
      description: 'จัดการข้อมูลหลัก และตั้งค่าระบบ',
      icon: CogIcon,
      href: '/settings',
      color: 'bg-gray-500'
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <WrenchScrewdriverIcon className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">
                ระบบจัดการการซ่อมเครื่องใช้ไฟฟ้า
              </h1>
            </div>
            <div className="text-sm text-gray-500">
              วันนี้: {new Date().toLocaleDateString('th-TH', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            ยินดีต้อนรับสู่ระบบจัดการการซ่อม
          </h2>
          <p className="text-xl text-gray-600">
            ระบบครบวงจรสำหรับการจัดการงานซ่อมเครื่องใช้ไฟฟ้า พร้อมระบบคิดเงิน บันทึกข้อมูล และออกใบรับประกัน
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="group block p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-lg ${item.color} text-white mr-4`}>
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600">
                  {item.title}
                </h3>
              </div>
              <p className="text-gray-600">
                {item.description}
              </p>
            </Link>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <WrenchScrewdriverIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">งานซ่อมรอดำเนินการ</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <ClipboardDocumentListIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">งานซ่อมกำลังดำเนินการ</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <CurrencyDollarIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">รายได้วันนี้</p>
                <p className="text-2xl font-bold text-gray-900">฿0</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DocumentTextIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">ใบรับประกันที่ออกแล้ว</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
