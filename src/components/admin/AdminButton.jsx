export default function AdminHeader() {
  return (
    <header className="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm">
      
      {/* Left */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          📊 Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Quản lý hệ thống Tiệm của Gấu 🐻
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">
        
        {/* Search */}
        <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-full">
          <input
            type="text"
            placeholder="Tìm kiếm..."
            className="bg-transparent outline-none text-sm px-2"
          />
          <span className="text-gray-500">🔍</span>
        </div>

        {/* Notification */}
        <div className="relative cursor-pointer">
          <span className="text-xl">🔔</span>
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
            3
          </span>
        </div>

        {/* User */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-9 h-9 bg-pink-400 text-white flex items-center justify-center rounded-full font-bold">
            A
          </div>
          <span className="text-gray-700 font-medium hidden sm:block">
            Admin
          </span>
        </div>

      </div>
    </header>
  );
}