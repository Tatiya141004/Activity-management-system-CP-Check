export default function StudentPage() {
  // ข้อมูลสถิติ
  const stats = [
    { 
      icon: "📅", 
      value: "50+", 
      label: "กิจกรรมที่เปิดรับ",
      bgColor: "bg-blue-100",
      textColor: "text-blue-600"
    },
    { 
      icon: "👥", 
      value: "2,000+", 
      label: "ผู้เข้าร่วม",
      bgColor: "bg-green-100",
      textColor: "text-green-600"
    },
    { 
      icon: "🏆", 
      value: "100+", 
      label: "รางวัล",
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-600"
    },
    { 
      icon: "📈", 
      value: "95%", 
      label: "ความพึงพอใจ",
      bgColor: "bg-purple-100",
      textColor: "text-purple-600"
    }
  ]

  return (
    <div>
      {/* Hero Section - ส่วนบนสีน้ำเงิน */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* ด้านซ้าย: ข้อความและปุ่ม */}
            <div>
              <div className="inline-flex items-center bg-blue-500 bg-opacity-50 rounded-full px-4 py-2 mb-4">
                <span className="text-sm">🎓 ระบบจัดการกิจกรรมนอกหลักสูตร</span>
              </div>
              
              <h1 className="text-4xl font-bold mb-4">
                ค้นพบกิจกรรมที่ใช่
                <br />
                สำหรับคุณ
              </h1>
              
              <p className="text-blue-100 mb-6">
                ระบบจัดการกิจกรรมนอกหลักสูตรที่ช่วยให้คุณค้นหา ลงทะเบียน
                และจัดเก็บผลงานได้ง่ายๆ ในที่เดียว
              </p>
              
              <div className="flex space-x-4">
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                  ค้นหากิจกรรม →
                </button>
                <button className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-500 transition-colors">
                  เรียนรู้เพิ่มเติม
                </button>
              </div>
            </div>

            {/* ด้านขวา: การ์ดสถิติ */}
            <div className="space-y-4">
              {/* การ์ดกิจกรรม */}
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-30">
                <div className="flex items-center space-x-4">
                  <div className="text-4xl">📅</div>
                  <div>
                    <div className="text-3xl font-bold">50+</div>
                    <div className="text-blue-100">กิจกรรมที่เปิดรับ</div>
                  </div>
                </div>
              </div>

              {/* การ์ดผู้เข้าร่วม */}
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-30">
                <div className="flex items-center space-x-4">
                  <div className="text-4xl">👥</div>
                  <div>
                    <div className="text-3xl font-bold">2,000+</div>
                    <div className="text-blue-100">ผู้เข้าร่วม</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - แถบสถิติด้านล่าง */}
      <section className="bg-white py-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${stat.bgColor} rounded-full mb-3`}>
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <div className={`text-3xl font-bold ${stat.textColor} mb-1`}>
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* More sections can be added here */}
    </div>
  )
}