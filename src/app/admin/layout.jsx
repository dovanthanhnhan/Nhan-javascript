import Sidebar from "@/components/admin/Sidebar";
import AdminHeader from "@/components/admin/AdminHeader";

export default function AdminLayout({ children }) {
  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">

      {/* Sidebar */}
      <aside className="w-64 h-full">
        <Sidebar />
      </aside>
      
      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Header */}
        <header className="shrink-0">
          <AdminHeader />
        </header>

        {/* Main */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="bg-white rounded-xl p-6 shadow-sm min-h-full">
            {children}
          </div>
        </main>

      </div>

    </div>
    
  );
}