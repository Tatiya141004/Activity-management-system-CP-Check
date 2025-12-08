"use client"

import { useState } from 'react'
import Link from 'next/link'

// Types
interface SoftSkill {
  id: number
  name: string
  description: string
  progress: number
  icon: string
  color: string
}

interface Activity {
  id: number
  title: string
  date: string
  tags: string[]
  type: 'workshop' | 'volunteer' | 'sport'
}

interface UpcomingEvent {
  id: number
  title: string
  description: string
  progress: number
  icon: string
}

interface Certificate {
  id: number
  title: string
  subtitle: string
  progress: number
}

// Mock Data
const statsData = [
  { label: 'กิจกรรมที่เข้าร่วม', value: '2', icon: '📋', trend: '+15%', color: 'blue' },
  { label: 'ชั่วโมงอาสา', value: '8', icon: '🔒', trend: '+23%', color: 'green' },
  { label: 'จัดทำเนื้อหาเสร็จ', value: '72%', icon: '⚡', trend: '+8%', color: 'purple' },
  { label: 'เกียรติบัตรอ้าง', value: '7', icon: '📜', trend: '+2', color: 'orange' },
]

const softSkills: SoftSkill[] = [
  {
    id: 1,
    name: 'การสื่อสาร',
    description: 'การถ่ายทอดความคิดได้อย่างชัดเจน รับฟัง และสื่อสารมวลชนอย่างมีประสิทธิภาพ',
    progress: 65,
    icon: '💬',
    color: 'bg-purple-500'
  },
  {
    id: 2,
    name: 'การทำงานเป็นทีม',
    description: 'ทำงานร่วมกับผู้อื่นอย่างมีส่วนร่วม กระตือรือร้น เคารพและเปิดกว้างต่อผู้อื่น',
    progress: 85,
    icon: '👥',
    color: 'bg-blue-500'
  },
  {
    id: 3,
    name: 'การจัดการ',
    description: 'วางแผนการทำงานอย่างมีระบบและดี การจัดลำดับ และการปฏิบัติตามแผนอย่างมีประสิทธิภาพ',
    progress: 75,
    icon: '📊',
    color: 'bg-green-500'
  },
  {
    id: 4,
    name: 'ความคิดสร้างสรรค์',
    description: 'การคิดค้นแก้ไข การคิดนอกกรอบ และการสร้างไอเดียใหม่ที่มีนวัฒน',
    progress: 70,
    icon: '💡',
    color: 'bg-pink-500'
  },
  {
    id: 5,
    name: 'การคิดเชิงวิพากษ์',
    description: 'การประเมินและวิเคราะห์ข้อมูล แยกแยะปัญหาจากเหตุผลอย่างมีเหตุผล',
    progress: 80,
    icon: '🧠',
    color: 'bg-orange-500'
  },
  {
    id: 6,
    name: 'การจัดการความผิด',
    description: 'การยอมรับความผิดพลาดและพัฒนาจากประสบการณ์ รักษาความสงบในการทำงาน',
    progress: 60,
    icon: '😌',
    color: 'bg-cyan-500'
  },
  {
    id: 7,
    name: 'การปรับตัว',
    description: 'การยืดหยุ่นเมื่อเจอความเปลี่ยนแปลง เรียนรู้เทคโนโลยีหรือสถานการณ์ใหม่ๆ',
    progress: 72,
    icon: '🔄',
    color: 'bg-indigo-500'
  }
]

const recentActivities: Activity[] = [
  {
    id: 1,
    title: 'Workshop: การพัฒนา Web Application ด้วย React และ TypeScript',
    date: '20 ต.ค.',
    tags: ['การสื่อสาร +3', 'ความคิดสร้างสรรค์ +3'],
    type: 'workshop'
  },
  {
    id: 2,
    title: 'โครงการอาสาพัฒนาชุมชน "น้ำใจนักศึกษา"',
    date: '15 ต.ค.',
    tags: ['การทำงานเป็นทีม +4', 'การจัดการ +4', 'การปรับตัว +4'],
    type: 'volunteer'
  }
]

const upcomingEvents: UpcomingEvent[] = [
  {
    id: 1,
    title: 'เข้าร่วมการจ้างงาน',
    description: 'เตรียม CV ดีสายหางาน',
    progress: 10,
    icon: '💼'
  },
  {
    id: 2,
    title: 'ทีมวิจัยใหม่',
    description: 'สานการนั้น เข็น',
    progress: 0,
    icon: '🔬'
  },
  {
    id: 3,
    title: 'นิทรรศ์',
    description: 'พยัชนา Workshop 3+',
    progress: 0,
    icon: '📚'
  }
]

const certificates: Certificate[] = [
  {
    id: 1,
    title: 'การสื่อสาร',
    subtitle: 'กระบวนการ Hackathon 2025',
    progress: 10
  },
  {
    id: 2,
    title: 'การทำงานทีม',
    subtitle: 'คอม UX/UI Design',
    progress: 8
  }
]

export default function SoftSkillsPage() {
  const [selectedSkill, setSelectedSkill] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Soft Skills Dashboard
          </h1>
          <p className="text-gray-600">
            ติดตามพัฒนาทักษะสำคัญที่จำเป็นสำหรับความสำเร็จในอาชีพและชีวิตประจำวัน
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          {statsData.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="text-2xl">{stat.icon}</div>
                <div className="flex items-center gap-1 text-green-600 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span>{stat.trend}</span>
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Skills */}
          <div className="lg:col-span-2 space-y-6">
            {/* Skills Progress */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">
                  ทักษะของคุณ
                </h2>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  ดูทั้งหมด →
                </button>
              </div>

              <div className="space-y-5">
                {softSkills.map((skill) => (
                  <div 
                    key={skill.id}
                    className="group cursor-pointer"
                    onClick={() => setSelectedSkill(selectedSkill === skill.id ? null : skill.id)}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 ${skill.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <span className="text-xl">{skill.icon}</span>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                              {skill.name}
                            </h3>
                            <p className="text-sm text-gray-600 line-clamp-1">
                              {skill.description}
                            </p>
                          </div>
                          <span className="text-lg font-bold text-gray-800 ml-4">
                            {skill.progress}%
                          </span>
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div 
                            className={`${skill.color} h-2.5 rounded-full transition-all duration-500`}
                            style={{ width: `${skill.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">
                  กิจกรรมล่าสุด
                </h2>
                <Link 
                  href="/student/my-registrations"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  ดูทั้งหมด →
                </Link>
              </div>

              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-medium text-gray-800 flex-1 pr-4">
                        {activity.title}
                      </h3>
                      <span className="text-sm text-gray-500 whitespace-nowrap">
                        {activity.date}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {activity.tags.map((tag, index) => (
                        <span 
                          key={index}
                          className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                ความก้าวหน้า
              </h2>
              
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">{event.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-800 text-sm mb-1">
                        {event.title}
                      </h3>
                      <p className="text-xs text-gray-600 mb-2">
                        {event.description}
                      </p>
                      {event.progress > 0 && (
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                            <div 
                              className="bg-blue-600 h-1.5 rounded-full"
                              style={{ width: `${event.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-600">{event.progress}%</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Milestone */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                แนะนำสำหรับคุณ
              </h2>
              
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 text-center border-2 border-dashed border-blue-300">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🏆</span>
                </div>
                <p className="text-gray-700 text-sm mb-4">
                  ทำต่อไปอีก 3 กิจกรรมเพื่อรับชื่อบัตร ควบคุมไปต้อง!
                </p>
                <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                  ดูแนะนำกิจกรรม
                </button>
              </div>
            </div>

            {/* Certificates in Progress */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                เกียรติบัตรที่กำลังทำ
              </h2>
              
              <div className="space-y-4">
                {certificates.map((cert) => (
                  <div key={cert.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">🎓</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-800 text-sm">
                          {cert.title}
                        </h3>
                        <p className="text-xs text-gray-600">
                          {cert.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                          style={{ width: `${cert.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600 font-medium">+{cert.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievement Badge */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-6 text-center border-2 border-yellow-200">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-4xl">🏅</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">
                ไม่ยอมแพ้!
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                ชอง 8 ชั่วโมงอาสา
              </p>
              <button className="w-full px-4 py-2 bg-white border border-yellow-300 text-yellow-700 rounded-lg hover:bg-yellow-50 font-medium text-sm">
                ดูไฟล์จัดเก็บทั้งหมด
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}