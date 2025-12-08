import Link from 'next/link'

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header / Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">S</span>
              </div>
              <span className="font-bold text-gray-800">
                ระบบจัดการกิจกรรม
              </span>
            </div>

            {/* Menu */}
            <div className="flex items-center space-x-6">
              <Link href="/student" className="text-gray-700 hover:text-blue-600">
                หน้าแรก
              </Link>
              <Link href="/student/event" className="text-gray-700 hover:text-blue-600">
                ค้นหากิจกรรม
              </Link>
              <Link href="/student/my-registrations" className="text-gray-700 hover:text-blue-600">
                กิจกรรมของฉัน
              </Link>
              <Link href="/student/soft-skills" className="text-gray-700 hover:text-blue-600">
                Soft Skills
              </Link>
              <Link href="/student/portfolio" className="text-gray-700 hover:text-blue-600">
                โปรตโฟลิโอ
              </Link>
              
              {/* User Menu */}
              <button className="flex items-center space-x-2">
                <span className="text-sm">👤</span>
                <span className="text-gray-700">ผู้ใช้งาน</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>
    </div>
  )
}