import Header from "./Header";
import Sidebar from "./Sidebar";
import { useAuth } from "../../context/AuthContext";
import { useState, useEffect } from "react";

export default function MainLayout({ children }) {
  const { user } = useAuth();
  const role = user?.role;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile]);

  const getWelcomeMessage = () => {
    if (!user) return "Chào mừng đến với SmartClinic";
    
    const roleMessages = {
      'admin': 'Quản lý hệ thống y tế thông minh',
      'doctor': 'Theo dõi lịch hẹn và bệnh nhân của bạn',
      'user': 'Theo dõi sức khỏe và lịch hẹn của bạn'
    };
    
    return roleMessages[role] || 'Chào mừng đến với SmartClinic';
  };

  const getPageTitle = () => {
    if (!user) return "Trang chủ";
    
    const roleTitles = {
      'admin': 'Bảng điều khiển Quản trị',
      'doctor': 'Bảng điều khiển Bác sĩ',
      'user': 'Bảng điều khiển Bệnh nhân'
    };
    
    return roleTitles[role] || 'Bảng điều khiển';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 via-white to-emerald-50/30">
      <Header />
      
      {/* Mobile sidebar toggle */}
      {user && (
        <>
          {sidebarOpen && (
            <div 
              className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}
          
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-emerald-400 shadow-lg shadow-blue-500/25 transition-all hover:scale-110 hover:shadow-xl hover:shadow-blue-500/35 md:hidden"
          >
            <svg 
              className={`h-6 w-6 text-white transition-transform ${sidebarOpen ? 'rotate-90' : ''}`} 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              {sidebarOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </>
      )}
      
      <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Sidebar - chỉ hiện khi có user */}
          {user && (
            <div className={`${sidebarOpen ? 'fixed inset-y-0 left-0 z-50 w-64' : 'hidden md:block'} md:col-span-3`}>
              <div className={`h-full transform bg-white shadow-xl shadow-blue-500/10 transition-transform duration-300 ease-in-out md:relative md:transform-none md:rounded-2xl md:border md:border-slate-200/50 md:bg-white/60 md:backdrop-blur-sm md:shadow-lg md:shadow-blue-500/5 ${
                sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
              }`}>
                <div className="flex h-full flex-col">
                  <div className="flex-1 overflow-y-auto p-4 md:p-6">
                    <Sidebar role={role} onItemClick={() => isMobile && setSidebarOpen(false)} />
                  </div>
                  
                  {/* Mobile close button */}
                  <div className="border-t border-slate-200/50 p-4 md:hidden">
                    <button
                      onClick={() => setSidebarOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-slate-50 to-slate-100 px-4 py-3 text-sm font-medium text-slate-700 hover:from-slate-100 hover:to-slate-200"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                      Đóng menu
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Main Content */}
          <main className={`${user ? 'md:col-span-9' : 'md:col-span-12'}`}>
            {/* Page Header */}
            <div className="mb-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent sm:text-3xl">
                    {getPageTitle()}
                  </h1>
                  <p className="mt-2 text-slate-600">
                    {getWelcomeMessage()}
                  </p>
                </div>
                
                {/* Breadcrumb */}
                {user && (
                  <div className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-white to-blue-50/50 px-4 py-2 text-sm text-slate-600">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span className="font-medium text-blue-600">{getPageTitle()}</span>
                  </div>
                )}
              </div>
            </div>
            
            {/* Content Container */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/50 bg-white/60 backdrop-blur-sm shadow-xl shadow-blue-500/5">
              <div className="p-6 md:p-8">
                {children}
              </div>
            </div>
          </main>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200/50 bg-gradient-to-r from-white to-blue-50/30">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Brand Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-emerald-400 text-white shadow-md">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                  SmartClinic
                </span>
              </div>
              <p className="text-sm text-slate-600">
                Hệ thống quản lý y tế thông minh, kết nối bác sĩ và bệnh nhân.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
                Liên kết nhanh
              </h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-slate-600 hover:text-blue-600 transition-colors">Trang chủ</a></li>
                <li><a href="#" className="text-sm text-slate-600 hover:text-blue-600 transition-colors">Về chúng tôi</a></li>
                <li><a href="#" className="text-sm text-slate-600 hover:text-blue-600 transition-colors">Dịch vụ</a></li>
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
                Liên hệ
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +84 123 456 789
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-600">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  info@smartclinic.com
                </li>
              </ul>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="mt-8 border-t border-slate-200/50 pt-8">
            <div className="flex flex-col items-center justify-between md:flex-row">
              <p className="text-sm text-slate-600">
                © 2024 SmartClinic. Tất cả quyền được bảo lưu.
              </p>
              <div className="mt-4 flex items-center gap-6 text-sm text-slate-600 md:mt-0">
                <span className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                  Hệ thống đang hoạt động
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}