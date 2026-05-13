import { NavLink } from "react-router-dom";
import { useState } from "react";

const linkBase = "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 group";
const linkActive = "bg-gradient-to-r from-blue-500 to-emerald-400 text-white shadow-lg shadow-blue-500/25";
const linkIdle = "text-slate-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-emerald-50 hover:text-blue-600";

const subLinkBase = "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-300 ml-6";
const subLinkActive = "bg-gradient-to-r from-blue-100 to-emerald-100 text-blue-600 font-semibold";
const subLinkIdle = "text-slate-600 hover:bg-slate-100 hover:text-blue-500";

function Item({ to, children, icon, hasSubmenu, isExpanded, onClick }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => {
        const baseClasses = `${linkBase} ${isActive ? linkActive : linkIdle}`;
        const expandedClass = hasSubmenu && isExpanded ? 'mb-2' : '';
        return `${baseClasses} ${expandedClass}`;
      }}
      end
      onClick={onClick}
    >
      {icon && (
        <div className={`flex h-6 w-6 items-center justify-center ${linkActive.includes('from-blue-500') ? 'text-white' : 'text-slate-500 group-hover:text-blue-500'}`}>
          {icon}
        </div>
      )}
      <span className="flex-1">{children}</span>
      {hasSubmenu && (
        <svg 
          className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''} ${linkActive.includes('from-blue-500') ? 'text-white' : 'text-slate-400 group-hover:text-blue-500'}`}
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      )}
    </NavLink>
  );
}

function SubItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `${subLinkBase} ${isActive ? subLinkActive : subLinkIdle}`}
      end
    >
      <div className="h-1.5 w-1.5 rounded-full bg-current opacity-60"></div>
      <span>{children}</span>
    </NavLink>
  );
}

export default function Sidebar({ role, onItemClick }) {
  const [expandedItems, setExpandedItems] = useState({
    appointments: false,
    medical: false,
    adminUsers: false,
    adminDoctors: false,
  });

  const toggleExpand = (item) => {
    setExpandedItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const handleItemClick = () => {
    if (onItemClick) {
      onItemClick();
    }
  };

  const renderUserSidebar = () => (
    <>
      <Item 
        to="/user" 
        icon={
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        }
        onClick={handleItemClick}
      >
        Dashboard
      </Item>
      
      <Item 
        to="/user/doctors" 
        icon={
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        }
        onClick={handleItemClick}
      >
        Tìm bác sĩ
      </Item>
      
      <div className="mb-2">
        <Item 
          to="#" 
          hasSubmenu 
          isExpanded={expandedItems.appointments}
          onClick={() => toggleExpand('appointments')}
          icon={
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
        >
          Lịch hẹn
        </Item>
        {expandedItems.appointments && (
          <div className="mt-1 space-y-1">
            <SubItem to="/user/appointments">Lịch hẹn của tôi</SubItem>
            <SubItem to="/user/appointments/new">Đặt lịch mới</SubItem>
          </div>
        )}
      </div>
      
      <div className="mb-2">
        <Item 
          to="#" 
          hasSubmenu 
          isExpanded={expandedItems.medical}
          onClick={() => toggleExpand('medical')}
          icon={
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          }
        >
          Hồ sơ y tế
        </Item>
        {expandedItems.medical && (
          <div className="mt-1 space-y-1">
            <SubItem to="/user/medical-profile">Hồ sơ cá nhân</SubItem>
            <SubItem to="/user/records">Hồ sơ bệnh án</SubItem>
            <SubItem to="/user/prescriptions">Đơn thuốc</SubItem>
          </div>
        )}
      </div>
    </>
  );

  const renderDoctorSidebar = () => (
    <>
      <Item 
        to="/doctor" 
        icon={
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        }
        onClick={handleItemClick}
      >
        Tổng quan
      </Item>
      
      <Item 
        to="/doctor/schedule" 
        icon={
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        }
        onClick={handleItemClick}
      >
        Lịch làm việc
      </Item>
      
      <Item 
        to="/doctor/appointments" 
        icon={
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        }
        onClick={handleItemClick}
      >
        Lịch hẹn
      </Item>
      
      <Item 
        to="/doctor/records" 
        icon={
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        }
        onClick={handleItemClick}
      >
        Tạo hồ sơ
      </Item>
      
      <Item 
        to="/doctor/patients" 
        icon={
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 8.695a28.426 28.426 0 01-2.02-.387M12 14v.01" />
          </svg>
        }
        onClick={handleItemClick}
      >
        Bệnh nhân
      </Item>
    </>
  );

  const renderAdminSidebar = () => (
    <>
      <Item 
        to="/admin" 
        icon={
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        }
        onClick={handleItemClick}
      >
        Dashboard
      </Item>
      
      <div className="mb-2">
        <Item 
          to="#" 
          hasSubmenu 
          isExpanded={expandedItems.adminUsers}
          onClick={() => toggleExpand('adminUsers')}
          icon={
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 8.695a28.426 28.426 0 01-2.02-.387M12 14v.01" />
            </svg>
          }
        >
          Quản lý người dùng
        </Item>
        {expandedItems.adminUsers && (
          <div className="mt-1 space-y-1">
            <SubItem to="/admin/users">Tất cả người dùng</SubItem>
            <SubItem to="/admin/users/patients">Bệnh nhân</SubItem>
            <SubItem to="/admin/users/doctors">Bác sĩ</SubItem>
          </div>
        )}
      </div>
      
      <div className="mb-2">
        <Item 
          to="#" 
          hasSubmenu 
          isExpanded={expandedItems.adminDoctors}
          onClick={() => toggleExpand('adminDoctors')}
          icon={
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          }
        >
          Quản lý bác sĩ
        </Item>
        {expandedItems.adminDoctors && (
          <div className="mt-1 space-y-1">
            <SubItem to="/admin/doctors">Thêm bác sĩ</SubItem>
            <SubItem to="/admin/schedules">Lịch làm việc</SubItem>
          </div>
        )}
      </div>
      
      <Item 
        to="/admin/specialties" 
        icon={
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        }
        onClick={handleItemClick}
      >
        Chuyên khoa
      </Item>
      
      <Item 
        to="/admin/appointments" 
        icon={
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        }
        onClick={handleItemClick}
      >
        Lịch hẹn
      </Item>
    </>
  );

  return (
    <aside className="w-full">
      {/* Sidebar Header */}
      <div className="mb-6 px-2">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-emerald-400 text-white shadow-md">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">Điều hướng</div>
            <div className="text-xs text-slate-500">
              {role === 'admin' ? 'Quản trị viên' : 
               role === 'doctor' ? 'Bác sĩ' : 
               role === 'user' ? 'Bệnh nhân' : 'Khách'}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="space-y-1">
        {role === "user" && renderUserSidebar()}
        {role === "doctor" && renderDoctorSidebar()}
        {role === "admin" && renderAdminSidebar()}
      </div>

      {/* Sidebar Footer */}
      <div className="mt-8 rounded-xl bg-gradient-to-r from-blue-50/50 to-emerald-50/50 p-4">
        <div className="text-center">
          <div className="text-xs font-medium text-slate-600">SmartClinic</div>
          <div className="mt-1 text-xs text-slate-500">Hệ thống y tế thông minh</div>
        </div>
      </div>
    </aside>
  );
}