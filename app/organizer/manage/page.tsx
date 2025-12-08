"use client"

import { useState } from 'react'
import Link from 'next/link'

// Types
interface Event {
  id: number
  title: string
  description: string
  date: string
  time: string
  location: string
  category: string
  status: 'draft' | 'published' | 'ongoing' | 'completed' | 'cancelled'
  registrations: number
  maxParticipants: number
  image: string
}

// Mock Data
const mockEvents: Event[] = [
  {
    id: 1,
    title: "Workshop: การพัฒนา Web Application ด้วย React และ TypeScript",
    description: "เรียนรู้การสร้าง Modern Web Application ด้วย React, TypeScript และ Tailwind CSS พร้อมนำไปสร้างต่อกับแจกของรางวัล...",
    date: "15 มิถุนายน 2568",
    time: "09:00-16:00",
    location: "ห้องปฏิบัติการคอมพิวเตอร์ 301",
    category: "Programming",
    status: "published",
    registrations: 48,
    maxParticipants: 80,
    image: ""
  },
  {
    id: 2,
    title: "สัมมนา: AI และ Machine Learning ในยุคดิจิทัล",
    description: "การประยุกต์ใช้เทคโนโลยี AI และ Machine Learning ในชีวิตประจำวันและธุรกิจยุคใหม่ทำให้สังคมสามารถนำกลับ...",
    date: "20 มิถุนายน 2568",
    time: "13:00-17:00",
    location: "หอประชุมใหญ่",
    category: "AI",
    status: "published",
    registrations: 156,
    maxParticipants: 200,
    image: ""
  },
  {
    id: 3,
    title: "การแข่งขัน Hackathon 2025: Build for Impact",
    description: "แข่งขันพัฒนาแอพพลิเคชั่นเพื่อแก้ไขปัญหาสังคม ภายในเวลา 48 ชั่วโมง ชิงของรางวัลมูลค่ารวมกว่า 100,000 บาท...",
    date: "1 ธันวาคม 2568",
    time: "08:00 - 12/12 17:00",
    location: "อาคารนวัตกรรม",
    category: "Competition",
    status: "ongoing",
    registrations: 64,
    maxParticipants: 80,
    image: ""
  }
]

const statusConfig = {
  draft: { label: 'ฉบับร่าง', color: 'bg-gray-100 text-gray-700', icon: '📝' },
  published: { label: 'เปิดรับสมัคร', color: 'bg-green-100 text-green-700', icon: '✅' },
  ongoing: { label: 'กำลังดำเนินการ', color: 'bg-blue-100 text-blue-700', icon: '🔄' },
  completed: { label: 'เสร็จสิ้น', color: 'bg-purple-100 text-purple-700', icon: '🏁' },
  cancelled: { label: 'ยกเลิก', color: 'bg-red-100 text-red-700', icon: '❌' }
}

const categories = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'programming', label: 'Programming' },
  { id: 'ai', label: 'AI' },
  { id: 'competition', label: 'Competition' },
  { id: 'workshop', label: 'Workshop' },
  { id: 'seminar', label: 'Seminar' }
]

const statusFilters = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'draft', label: 'ฉบับร่าง' },
  { id: 'published', label: 'เปิดรับสมัคร' },
  { id: 'ongoing', label: 'กำลังดำเนินการ' },
  { id: 'completed', label: 'เสร็จสิ้น' }
]

export default function OrganizerEventsPage() {
  const [events, setEvents] = useState<Event[]>(mockEvents)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  // Filter events
  const filteredEvents = events.filter(event => {
    const matchSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchCategory = selectedCategory === 'all' || event.category.toLowerCase() === selectedCategory.toLowerCase()
    const matchStatus = selectedStatus === 'all' || event.status === selectedStatus
    return matchSearch && matchCategory && matchStatus
  })

  // Stats
  const stats = {
    total: events.length,
    published: events.filter(e => e.status === 'published').length,
    ongoing: events.filter(e => e.status === 'ongoing').length,
    draft: events.filter(e => e.status === 'draft').length
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                จัดการกิจกรรมทั้งหมด
              </h1>
              <p className="text-gray-600">
                จัดการ สร้าง และดูข้อมูลกิจกรรมของคุณ
              </p>
            </div>
            <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium flex items-center gap-2 shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              สร้างกิจกรรมใหม่
            </button>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700 mb-1">กิจกรรมทั้งหมด</p>
                  <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
                </div>
                <div className="text-3xl">📋</div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700 mb-1">เปิดรับสมัคร</p>
                  <p className="text-2xl font-bold text-green-900">{stats.published}</p>
                </div>
                <div className="text-3xl">✅</div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-700 mb-1">กำลังดำเนินการ</p>
                  <p className="text-2xl font-bold text-orange-900">{stats.ongoing}</p>
                </div>
                <div className="text-3xl">🔄</div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-700 mb-1">ฉบับร่าง</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.draft}</p>
                </div>
                <div className="text-3xl">📝</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search & Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          {/* Search Bar */}
          <div className="flex gap-4 mb-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="ค้นหากิจกรรม..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <svg className="absolute left-3 top-3 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* View Mode */}
            <div className="flex gap-2 border border-gray-300 rounded-lg p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded ${viewMode === "grid" ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"}`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded ${viewMode === "list" ? "bg-purple-100 text-purple-600" : "text-gray-600 hover:bg-gray-100"}`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <span className="text-sm font-medium text-gray-700">สถานะ:</span>
            <div className="flex flex-wrap gap-2">
              {statusFilters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedStatus(filter.id)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    selectedStatus === filter.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <span className="text-sm font-medium text-gray-700">ประเภท:</span>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            พบ <span className="font-semibold">{filteredEvents.length}</span> กิจกรรม
          </p>
        </div>

        {/* Events Grid/List */}
        {filteredEvents.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              ไม่พบกิจกรรม
            </h3>
            <p className="text-gray-600 mb-6">
              ลองเปลี่ยนคำค้นหาหรือตัวกรองใหม่
            </p>
            <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium">
              สร้างกิจกรรมใหม่
            </button>
          </div>
        ) : (
          <div className={viewMode === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} viewMode={viewMode} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Event Card Component
function EventCard({ event, viewMode }: { event: Event; viewMode: "grid" | "list" }) {
  const status = statusConfig[event.status]
  const progress = Math.round((event.registrations / event.maxParticipants) * 100)

  if (viewMode === "list") {
    return (
      <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 flex gap-6">
        {/* Image */}
        <div className="w-48 h-32 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex-shrink-0 relative">
          <div className="absolute top-2 left-2">
            <span className={`${status.color} text-xs px-3 py-1 rounded-full font-medium`}>
              {status.icon} {status.label}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="mb-2">
                <span className="inline-block bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded">
                  {event.category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                {event.title}
              </h3>
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {event.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span>📅</span>
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>⏰</span>
                <span>{event.time}</span>
              </div>
            </div>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span>📍</span>
                <span>{event.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>👥</span>
                <span>{event.registrations}/{event.maxParticipants} คน ({progress}%)</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-600 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 font-medium">
              แก้ไข
            </button>
            <button className="px-4 py-2 border border-purple-300 text-purple-600 rounded-lg text-sm hover:bg-purple-50 font-medium">
              ดูรายละเอียด
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Grid View
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      {/* Image */}
      <div className="h-48 bg-gradient-to-br from-purple-500 to-pink-600 relative">
        <div className="absolute top-3 left-3">
          <span className={`${status.color} text-xs px-3 py-1.5 rounded-full font-medium`}>
            {status.icon} {status.label}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="bg-purple-600 text-white text-xs px-3 py-1.5 rounded-full font-medium">
            {event.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 min-h-[3.5rem]">
          {event.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 min-h-[2.5rem]">
          {event.description}
        </p>

        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-2">
            <span>📅</span>
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>⏰</span>
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📍</span>
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>

        {/* Registrations */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-600">ผู้ลงทะเบียน</span>
            <span className="font-semibold text-gray-800">
              {event.registrations}/{event.maxParticipants} ({progress}%)
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-purple-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 font-medium">
            แก้ไข
          </button>
          <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 font-medium">
            ดูรายละเอียด
          </button>
        </div>
      </div>
    </div>
  )
}