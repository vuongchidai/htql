import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, NavLink, useLocation, Navigate } from 'react-router-dom';
import { LayoutDashboard, School as SchoolIcon, MessagesSquare, FileText, Settings, Bell, Search, UserCircle, Briefcase } from 'lucide-react';
import { Dashboard } from './pages/Dashboard';
import { SchoolManagement } from './pages/SchoolManagement';
import { AiAssistant } from './pages/AiAssistant';
import { DocumentManagement } from './pages/DocumentManagement';
import { School, SchoolLevel, SchoolStatus, Document, DocumentType, DocumentStatus } from './types';

// Mock Data Seeds
const SEED_SCHOOLS: School[] = [
  { id: '1', name: 'THPT Chuyên Lê Hồng Phong', district: 'Quận 5', level: SchoolLevel.HIGH_SCHOOL, principal: 'Phạm Thị Yến', studentCount: 2400, teacherCount: 150, status: SchoolStatus.ACTIVE, budget: 15.5, performanceScore: 98 },
  { id: '2', name: 'THPT Nguyễn Thượng Hiền', district: 'Tân Bình', level: SchoolLevel.HIGH_SCHOOL, principal: 'Trần Văn Minh', studentCount: 2100, teacherCount: 130, status: SchoolStatus.ACTIVE, budget: 12.0, performanceScore: 96 },
  { id: '3', name: 'THCS Lê Quý Đôn', district: 'Quận 3', level: SchoolLevel.SECONDARY, principal: 'Nguyễn Văn A', studentCount: 1800, teacherCount: 90, status: SchoolStatus.ACTIVE, budget: 8.5, performanceScore: 92 },
  { id: '4', name: 'TH Tiểu học Hòa Bình', district: 'Quận 1', level: SchoolLevel.PRIMARY, principal: 'Lê Thị B', studentCount: 1200, teacherCount: 50, status: SchoolStatus.UNDER_CONSTRUCTION, budget: 5.0, performanceScore: 85 },
  { id: '5', name: 'THPT Gia Định', district: 'Bình Thạnh', level: SchoolLevel.HIGH_SCHOOL, principal: 'Hoàng Minh Tuấn', studentCount: 2000, teacherCount: 125, status: SchoolStatus.ACTIVE, budget: 11.2, performanceScore: 94 },
];

const SEED_DOCUMENTS: Document[] = [
  { id: '1', code: '123/SGD-ĐT', title: 'Về việc hướng dẫn tổ chức thi tốt nghiệp THPT 2024', type: DocumentType.OFFICIAL_LETTER, author: 'Nguyễn Văn Hiếu', date: '2024-03-15', status: DocumentStatus.PUBLISHED, content: 'Căn cứ quy chế thi tốt nghiệp...' },
  { id: '2', code: '45/QĐ-SGD', title: 'Quyết định bổ nhiệm Hiệu trưởng THPT Lê Quý Đôn', type: DocumentType.DECISION, author: 'UBND Thành phố', date: '2024-02-10', status: DocumentStatus.PUBLISHED, content: 'Quyết định bổ nhiệm ông...' }
];

const SidebarItem = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => 
        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
          isActive 
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
        }`
      }
    >
      <div className="group-hover:scale-110 transition-transform duration-200">{icon}</div>
      <span className="font-medium">{label}</span>
    </NavLink>
  );
};

const AppContent = () => {
  const location = useLocation();

  // State Management with Persistence
  const [schools, setSchools] = useState<School[]>(() => {
    const saved = localStorage.getItem('edugov_schools');
    return saved ? JSON.parse(saved) : SEED_SCHOOLS;
  });

  const [documents, setDocuments] = useState<Document[]>(() => {
    const saved = localStorage.getItem('edugov_documents');
    return saved ? JSON.parse(saved) : SEED_DOCUMENTS;
  });

  useEffect(() => {
    localStorage.setItem('edugov_schools', JSON.stringify(schools));
  }, [schools]);

  useEffect(() => {
    localStorage.setItem('edugov_documents', JSON.stringify(documents));
  }, [documents]);

  // CRUD Operations
  const handleAddSchool = (newSchool: School) => {
    setSchools(prev => [newSchool, ...prev]);
  };

  const handleUpdateSchool = (updatedSchool: School) => {
    setSchools(prev => prev.map(s => s.id === updatedSchool.id ? updatedSchool : s));
  };

  const handleDeleteSchool = (id: string) => {
    setSchools(prev => prev.filter(s => s.id !== id));
  };

  const handleAddDocument = (newDoc: Document) => {
    setDocuments(prev => [newDoc, ...prev]);
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Tổng Quan';
      case '/schools': return 'Danh Sách Trường';
      case '/documents': return 'Quản Lý Công Văn';
      case '/assistant': return 'Trợ Lý AI';
      case '/reports': return 'Báo Cáo & Thống Kê';
      default: return 'EduGov';
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-200 flex flex-col fixed h-full z-20">
        <div className="p-6 flex items-center gap-3 border-b border-gray-100">
          <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md">
            SGD
          </div>
          <div>
            <h1 className="font-bold text-gray-800 text-lg leading-tight">Sở Giáo Dục</h1>
            <p className="text-xs text-gray-400 font-medium tracking-wide">TP. HỒ CHÍ MINH</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-2">Quản Lý</p>
          <SidebarItem to="/" icon={<LayoutDashboard size={20} />} label="Tổng Quan" />
          <SidebarItem to="/schools" icon={<SchoolIcon size={20} />} label="Trường Học" />
          <SidebarItem to="/documents" icon={<Briefcase size={20} />} label="Công Văn & VB" />
          
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-6">Thông Minh</p>
          <SidebarItem to="/assistant" icon={<MessagesSquare size={20} />} label="Trợ Lý AI Gemini" />
          <SidebarItem to="/reports" icon={<FileText size={20} />} label="Báo Cáo Tự Động" />

          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-6">Hệ Thống</p>
          <SidebarItem to="/settings" icon={<Settings size={20} />} label="Cấu Hình" />
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white font-semibold shadow-sm">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">Admin Sở GD</p>
              <p className="text-xs text-gray-500 truncate">admin@sgdtphcm.gov.vn</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <h2 className="text-xl font-bold text-gray-800">{getPageTitle()}</h2>
          
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Tìm kiếm nhanh..." 
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 transition-all"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </button>
              <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
                <UserCircle size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-8 bg-gray-50/50">
          <div className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard schools={schools} />} />
              <Route 
                path="/schools" 
                element={
                  <SchoolManagement 
                    schools={schools} 
                    onAddSchool={handleAddSchool}
                    onUpdateSchool={handleUpdateSchool}
                    onDeleteSchool={handleDeleteSchool}
                  />
                } 
              />
              <Route 
                path="/documents" 
                element={
                  <DocumentManagement 
                    documents={documents}
                    onAddDocument={handleAddDocument}
                    onDeleteDocument={handleDeleteDocument}
                  />
                }
              />
              <Route path="/assistant" element={<AiAssistant schools={schools} />} />
              <Route path="/reports" element={
                <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                  <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6 text-blue-500">
                    <FileText size={48} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Hệ Thống Báo Cáo Nâng Cao</h3>
                  <p className="text-gray-500 max-w-md">Tính năng đang được phát triển. Vui lòng sử dụng Trợ Lý AI để trích xuất báo cáo nhanh từ dữ liệu hiện tại.</p>
                </div>
              } />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}