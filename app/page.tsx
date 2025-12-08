const roles = [
  {
    id: "student",
    href: "/student",
    icon: "👤",
    title: "ผู้เข้าร่วม / นักศึกษา",
    description: "ค้นหาและลงทะเบียนกิจกรรมต่างๆ อัปโหลดเอกสาร อัปโหลดผลงาน",
    features: [
      "เข้าร่วมกิจกรรมนอก",
      "ดู Soft Skills Dashboard",
      "อัปโหลดเอกสารผลงาน",
      "ค้นหานอกเหนือจากเมนู"
    ],
    buttonColor: "bg-blue-500 hover:bg-blue-600",
    iconBg: "bg-blue-500"
  },
  {
    id: "organizer",
    href: "/organizer",
    icon: "📋",
    title: "ผู้จัดกิจกรรม",
    description: "สร้างและจัดการกิจกรรม ดูรายชื่อผู้เข้าร่วม เห็นภาพรวมกิจกรรม",
    features: [
      "เข้าจัดกิจกรรมใหม่",
      "จัดการผู้เข้าร่วม",
      "ดู Analytics Dashboard",
      "ออกใบประกาศ"
    ],
    buttonColor: "bg-purple-500 hover:bg-purple-600",
    iconBg: "bg-purple-500"
  }
]

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-lg mb-4">
            <span className="text-white text-2xl">👥</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            เลือกประเภทผู้ใช้งาน
          </h1>
          <p className="text-gray-600 text-sm">
            กรุณาเลือกว่าคุณต้องการเข้าใช้งานในฐานะผู้ใช้ประเภทใดเพื่อใช้งานฟังก์ชัน หรือดูข้อมูลเกี่ยวกับกิจกรรมและผลงานของคุณ
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {roles.map((role) => (
            <div key={role.id} className="bg-white rounded-lg shadow-md p-8">
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className={`w-16 h-16 ${role.iconBg} rounded-full flex items-center justify-center`}>
                  <span className="text-white text-2xl">{role.icon}</span>
                </div>
              </div>

              {/* Title & Description */}
              <h2 className="text-xl font-bold text-center text-gray-800 mb-2">
                {role.title}
              </h2>
              <p className="text-gray-600 text-sm text-center mb-6">
                {role.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-700 mb-3">
                  ฟังก์ชันเด่น:
                </p>
                <ul className="space-y-2">
                  {role.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-700">
                      <span className="text-blue-500 mr-2">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button */}
              <a
                href={role.href}
                className={`block w-full ${role.buttonColor} text-white text-center py-3 rounded-lg font-medium transition-colors`}
              >
                เข้าใช้งานในฐานะ{role.title}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}