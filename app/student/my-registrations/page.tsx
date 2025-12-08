"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'

// Types
interface Registration {
  id: number
  eventId: number
  eventTitle: string
  eventDate: string
  eventTime: string
  eventLocation: string
  registeredAt: string
  status: 'confirmed' | 'pending' | 'cancelled'
  qrCode: string
  checkInDeadline: string
  category: string
}

// Mock Data
const mockRegistrations: Registration[] = [
  {
    id: 1,
    eventId: 1,
    eventTitle: "Workshop: การพัฒนา Web Application ด้วย React และ TypeScript",
    eventDate: "15 พฤศจิกายน 2568",
    eventTime: "09:00-16:00",
    eventLocation: "ห้องปฏิบัติการคอมพิวเตอร์ 301",
    registeredAt: "10 พฤศจิกายน 2568 เวลา 10:30",
    status: "confirmed",
    qrCode: "QR-2024-001-ABC",
    checkInDeadline: "15 พฤศจิกายน 2568 เวลา 08:45",
    category: "เทคโนโลยี"
  },
  {
    id: 2,
    eventId: 2,
    eventTitle: "กีฬาสีมหาวิทยาลัยขอนแก่น ประจำปี 2025",
    eventDate: "25 พฤศจิกายน 2568",
    eventTime: "08:00-18:00",
    eventLocation: "สนามกีฬากลาง มหาวิทยาลัยขอนแก่น",
    registeredAt: "5 พฤศจิกายน 2568 เวลา 14:20",
    status: "confirmed",
    qrCode: "QR-2024-002-XYZ",
    checkInDeadline: "25 พฤศจิกายน 2568 เวลา 07:45",
    category: "กีฬา"
  },
  {
    id: 3,
    eventId: 3,
    eventTitle: "โครงการอาสาพัฒนาชุมชน \"น้ำใจนักศึกษา\"",
    eventDate: "15 ธันวาคม 2568",
    eventTime: "07:00-17:00",
    eventLocation: "โรงเรียนบ้านหนองกรณ์ ต.หนองกรณ์ อ.กระนวน จ.ขอนแก่น",
    registeredAt: "1 ธันวาคม 2568 เวลา 10:30",
    status: "confirmed",
    qrCode: "QR-2024-003-DEF",
    checkInDeadline: "15 ธันวาคม 2568 เวลา 06:45",
    category: "อาสาสมัคร"
  },
  {
    id: 4,
    eventId: 4,
    eventTitle: "สัมมนา: AI และ Machine Learning ในยุคดิจิทัล",
    eventDate: "5 ตุลาคม 2568",
    eventTime: "13:00-16:00",
    eventLocation: "หอประชุมใหญ่",
    registeredAt: "25 กันยายน 2568 เวลา 09:15",
    status: "cancelled",
    qrCode: "QR-2024-004-GHI",
    checkInDeadline: "5 ตุลาคม 2568 เวลา 12:45",
    category: "วิชาการ"
  }
]

export default function MyRegistrationsPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming')
  const [registrations, setRegistrations] = useState<Registration[]>(mockRegistrations)
  const [showQRModal, setShowQRModal] = useState<Registration | null>(null)

  const handleCancelRegistration = (id: number) => {
    if (confirm('คุณแน่ใจหรือไม่ที่จะยกเลิกการลงทะเบียน?')) {
      setRegistrations(prev =>
        prev.map(reg =>
          reg.id === id ? { ...reg, status: 'cancelled' as const } : reg
        )
      )
      // แสดง notification
      alert('ยกเลิกการลงทะเบียนเรียบร้อยแล้ว')
    }
  }

  const filteredRegistrations = registrations.filter(reg => {
    if (activeTab === 'upcoming') return reg.status === 'confirmed'
    if (activeTab === 'cancelled') return reg.status === 'cancelled'
    if (activeTab === 'past') return reg.status === 'pending' // จำลอง past events
    return false
  })

  const confirmedCount = registrations.filter(r => r.status === 'confirmed').length
  const cancelledCount = registrations.filter(r => r.status === 'cancelled').length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                การลงทะเบียนของฉัน
              </h1>
              <p className="text-gray-600">
                ดูและจัดการกิจกรรมที่คุณลงทะเบียนไว้
              </p>
            </div>
            <button
              onClick={() => router.push('/student/events')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              ค้นหากิจกรรมเพิ่ม
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">กำลังจะมาถึง</p>
                <p className="text-3xl font-bold text-blue-600">{confirmedCount}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📅</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">เข้าร่วมแล้ว</p>
                <p className="text-3xl font-bold text-green-600">0</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">✅</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">ยกเลิกแล้ว</p>
                <p className="text-3xl font-bold text-red-600">{cancelledCount}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">❌</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${
                activeTab === 'upcoming'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <span>📅</span>
                <span>กำลังจะมาถึง</span>
                <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full font-semibold">
                  {confirmedCount}
                </span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${
                activeTab === 'past'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <span>✅</span>
                <span>เข้าร่วมแล้ว</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('cancelled')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${
                activeTab === 'cancelled'
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <span>❌</span>
                <span>ยกเลิกแล้ว</span>
                <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full font-semibold">
                  {cancelledCount}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Registration List */}
        <div className="space-y-4">
          {filteredRegistrations.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="text-6xl mb-4">
                {activeTab === 'upcoming' && '📋'}
                {activeTab === 'past' && '✅'}
                {activeTab === 'cancelled' && '❌'}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {activeTab === 'upcoming' && 'ไม่มีกิจกรรมที่กำลังจะมาถึง'}
                {activeTab === 'past' && 'ไม่มีกิจกรรมที่เข้าร่วมแล้ว'}
                {activeTab === 'cancelled' && 'ไม่มีการลงทะเบียนที่ยกเลิก'}
              </h3>
              <p className="text-gray-600 mb-6">
                {activeTab === 'upcoming' && 'คุณยังไม่ได้ลงทะเบียนกิจกรรมใดๆ เลย'}
                {activeTab === 'past' && 'คุณยังไม่มีกิจกรรมที่เสร็จสิ้นแล้ว'}
                {activeTab === 'cancelled' && 'คุณไม่มีการลงทะเบียนที่ถูกยกเลิก'}
              </p>
              {activeTab === 'upcoming' && (
                <button
                  onClick={() => router.push('/student/events')}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  ค้นหากิจกรรม
                </button>
              )}
            </div>
          ) : (
            filteredRegistrations.map((reg) => (
              <RegistrationCard
                key={reg.id}
                registration={reg}
                onCancel={handleCancelRegistration}
                onShowQR={() => setShowQRModal(reg)}
              />
            ))
          )}
        </div>
      </div>

      {/* QR Code Modal */}
      {showQRModal && (
        <QRCodeModal
          registration={showQRModal}
          onClose={() => setShowQRModal(null)}
        />
      )}
    </div>
  )
}

// Registration Card Component
function RegistrationCard({
  registration,
  onCancel,
  onShowQR
}: {
  registration: Registration
  onCancel: (id: number) => void
  onShowQR: () => void
}) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <span className="bg-green-100 text-green-700 text-xs px-3 py-1.5 rounded-full font-medium">✓ ยืนยันแล้ว</span>
      case 'pending':
        return <span className="bg-yellow-100 text-yellow-700 text-xs px-3 py-1.5 rounded-full font-medium">⏳ รอดำเนินการ</span>
      case 'cancelled':
        return <span className="bg-red-100 text-red-700 text-xs px-3 py-1.5 rounded-full font-medium">✕ ยกเลิกแล้ว</span>
      default:
        return null
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6">
      <div className="flex gap-6">
        {/* Left: Event Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded font-medium">
                  {registration.category}
                </span>
                {getStatusBadge(registration.status)}
              </div>
              <h3 className="text-lg font-bold text-gray-800">
                {registration.eventTitle}
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3 mb-4">
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-base">📅</span>
                <span>{registration.eventDate}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-base">⏰</span>
                <span>{registration.eventTime}</span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-base">📍</span>
                <span className="line-clamp-1">{registration.eventLocation}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-base">🎫</span>
                <span>ลงทะเบียนเมื่อ: {registration.registeredAt}</span>
              </div>
            </div>
          </div>

          {registration.status === 'confirmed' && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-amber-800 flex items-start gap-2">
                <span className="text-base">⚠️</span>
                <span>
                  <span className="font-medium">กรุณาเช็คอินก่อน:</span> {registration.checkInDeadline}
                </span>
              </p>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-2">
            {registration.status === 'confirmed' && (
              <>
                <button
                  onClick={onShowQR}
                  className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                  แสดง QR Code
                </button>
                <button
                  onClick={() => onCancel(registration.id)}
                  className="px-6 py-2.5 border-2 border-red-300 text-red-600 rounded-lg hover:bg-red-50 font-medium transition-colors"
                >
                  ยกเลิก
                </button>
              </>
            )}
            {registration.status === 'cancelled' && (
              <button
                className="flex-1 px-4 py-2.5 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed font-medium"
                disabled
              >
                ยกเลิกแล้ว
              </button>
            )}
          </div>
        </div>

        {/* Right: QR Code Preview */}
        {registration.status === 'confirmed' && (
          <div className="hidden md:block w-32 flex-shrink-0">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-dashed border-blue-300 rounded-lg p-4 aspect-square flex items-center justify-center cursor-pointer hover:border-blue-500 transition-colors"
                 onClick={onShowQR}>
              <div className="text-center">
                <div className="text-4xl mb-2">📱</div>
                <div className="text-xs text-gray-600 font-medium">คลิกเพื่อดู</div>
                <div className="text-xs text-gray-500 mt-1">QR Code</div>
              </div>
            </div>
            <div className="text-xs text-gray-500 text-center mt-2 font-mono">
              {registration.qrCode}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// QR Code Modal Component
function QRCodeModal({
  registration,
  onClose
}: {
  registration: Registration
  onClose: () => void
}) {
  const handleDownload = () => {
    alert(`ดาวน์โหลด QR Code: ${registration.qrCode}`)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800">QR Code เช็คอิน</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="text-center mb-6">
          <div className="bg-white border-4 border-blue-600 rounded-lg p-8 inline-block mb-4">
            <div className="w-48 h-48 bg-gradient-to-br from-blue-100 to-purple-100 rounded flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-2">📱</div>
                <div className="text-sm text-gray-600">QR Code จำลอง</div>
              </div>
            </div>
          </div>

          <p className="font-mono text-sm text-gray-600 mb-2">
            {registration.qrCode}
          </p>
          <p className="text-xs text-gray-500">
            {registration.eventTitle}
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <p className="text-sm text-blue-800">
            <span className="font-medium">📍 สำคัญ:</span> นำ QR Code นี้ไปสแกนเพื่อเช็คอินก่อน {registration.checkInDeadline}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            ดาวน์โหลด
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
          >
            ปิด
          </button>
        </div>
      </div>
    </div>
  )
}