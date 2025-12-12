import React, { useState } from 'react';
import { School, SchoolStatus, SchoolLevel } from '../types';
import { Search, Filter, MoreHorizontal, Plus, Edit2, Trash2, Save, X, AlertTriangle } from 'lucide-react';
import { Modal } from '../components/Modal';

interface SchoolManagementProps {
  schools: School[];
  onAddSchool: (school: School) => void;
  onUpdateSchool: (school: School) => void;
  onDeleteSchool: (id: string) => void;
}

export const SchoolManagement: React.FC<SchoolManagementProps> = ({ schools, onAddSchool, onUpdateSchool, onDeleteSchool }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchool, setEditingSchool] = useState<School | null>(null);
  
  // Delete Confirmation State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [schoolToDelete, setSchoolToDelete] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<School>>({
    name: '',
    district: '',
    level: SchoolLevel.PRIMARY,
    principal: '',
    studentCount: 0,
    teacherCount: 0,
    status: SchoolStatus.ACTIVE,
    budget: 0,
    performanceScore: 0
  });

  const filteredSchools = schools.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.principal.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = filterLevel === 'All' || s.level === filterLevel;
    return matchesSearch && matchesLevel;
  });

  const handleOpenModal = (school?: School) => {
    if (school) {
      setEditingSchool(school);
      setFormData(school);
    } else {
      setEditingSchool(null);
      setFormData({
        name: '',
        district: '',
        level: SchoolLevel.PRIMARY,
        principal: '',
        studentCount: 0,
        teacherCount: 0,
        status: SchoolStatus.ACTIVE,
        budget: 0,
        performanceScore: 80
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingSchool) {
      onUpdateSchool({ ...formData as School, id: editingSchool.id });
    } else {
      const newSchool: School = {
        ...formData as School,
        id: Date.now().toString(),
      };
      onAddSchool(newSchool);
    }
    setIsModalOpen(false);
  };

  const handleDeleteClick = (id: string) => {
    setSchoolToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (schoolToDelete) {
      onDeleteSchool(schoolToDelete);
      setIsDeleteModalOpen(false);
      setSchoolToDelete(null);
    }
  };

  const getStatusColor = (status: SchoolStatus) => {
    switch (status) {
      case SchoolStatus.ACTIVE: return 'bg-green-100 text-green-700';
      case SchoolStatus.UNDER_CONSTRUCTION: return 'bg-yellow-100 text-yellow-700';
      case SchoolStatus.SUSPENDED: return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quản lý Trường học</h1>
          <p className="text-gray-500 mt-1">Danh sách các đơn vị trực thuộc Sở</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span>Thêm trường mới</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Filters */}
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Tìm kiếm tên trường, hiệu trưởng..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter size={18} className="text-gray-500" />
            <select 
              className="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
            >
              <option value="All">Tất cả cấp học</option>
              {Object.values(SchoolLevel).map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 font-medium">
              <tr>
                <th className="px-6 py-4">Tên trường & Quận</th>
                <th className="px-6 py-4">Cấp học</th>
                <th className="px-6 py-4">Hiệu trưởng</th>
                <th className="px-6 py-4 text-center">Học sinh</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4">Đánh giá</th>
                <th className="px-6 py-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSchools.map((school) => (
                <tr key={school.id} className="hover:bg-blue-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{school.name}</div>
                    <div className="text-xs text-gray-500">{school.district}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{school.level}</td>
                  <td className="px-6 py-4 text-gray-600">{school.principal}</td>
                  <td className="px-6 py-4 text-center font-medium">{school.studentCount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(school.status)}`}>
                      {school.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${school.performanceScore >= 90 ? 'bg-green-500' : school.performanceScore >= 70 ? 'bg-blue-500' : 'bg-yellow-500'}`} 
                          style={{ width: `${school.performanceScore}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600">{school.performanceScore}/100</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleOpenModal(school)}
                        className="p-1.5 hover:bg-blue-100 text-blue-600 rounded-md transition-colors" 
                        title="Chỉnh sửa"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(school.id)}
                        className="p-1.5 hover:bg-red-100 text-red-600 rounded-md transition-colors"
                        title="Xóa"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              
              {filteredSchools.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                      <Search size={48} className="text-gray-300 mb-4" />
                      <p className="text-lg font-medium text-gray-600">Không tìm thấy dữ liệu</p>
                      <p className="text-sm">Thử thay đổi bộ lọc hoặc thêm trường mới.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingSchool ? "Cập nhật thông tin trường học" : "Thêm hồ sơ trường mới"}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Tên trường học *</label>
              <input
                required
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="Ví dụ: THPT Chuyên Lê Hồng Phong"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quận/Huyện *</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.district}
                onChange={e => setFormData({...formData, district: e.target.value})}
              >
                <option value="">Chọn Quận/Huyện</option>
                <option value="Quận 1">Quận 1</option>
                <option value="Quận 3">Quận 3</option>
                <option value="Quận 5">Quận 5</option>
                <option value="Quận 10">Quận 10</option>
                <option value="Bình Thạnh">Bình Thạnh</option>
                <option value="Tân Bình">Tân Bình</option>
                <option value="Thủ Đức">Thủ Đức</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cấp học</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.level}
                onChange={e => setFormData({...formData, level: e.target.value as SchoolLevel})}
              >
                {Object.values(SchoolLevel).map(lvl => (
                  <option key={lvl} value={lvl}>{lvl}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hiệu trưởng</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.principal}
                onChange={e => setFormData({...formData, principal: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Trạng thái</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value as SchoolStatus})}
              >
                {Object.values(SchoolStatus).map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Số lượng học sinh</label>
              <input
                type="number"
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.studentCount}
                onChange={e => setFormData({...formData, studentCount: Number(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Số lượng giáo viên</label>
              <input
                type="number"
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.teacherCount}
                onChange={e => setFormData({...formData, teacherCount: Number(e.target.value)})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ngân sách (Tỷ VNĐ)</label>
              <input
                type="number"
                min="0"
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.budget}
                onChange={e => setFormData({...formData, budget: Number(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Điểm thi đua (0-100)</label>
              <input
                type="number"
                min="0"
                max="100"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.performanceScore}
                onChange={e => setFormData({...formData, performanceScore: Number(e.target.value)})}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-5 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium flex items-center gap-2"
            >
              <Save size={18} />
              {editingSchool ? 'Lưu thay đổi' : 'Thêm trường mới'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Xác nhận xóa"
        maxWidth="max-w-md"
      >
        <div className="flex flex-col items-center text-center p-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-4 animate-bounce">
            <AlertTriangle size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Bạn có chắc chắn?</h3>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Hành động này sẽ xóa hoàn toàn dữ liệu của trường học này khỏi hệ thống. <br/>
            <span className="font-semibold text-red-500">Hành động này không thể hoàn tác.</span>
          </p>
          <div className="flex gap-4 w-full">
            <button 
              onClick={() => setIsDeleteModalOpen(false)}
              className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 font-medium transition-colors"
            >
              Hủy bỏ
            </button>
            <button 
              onClick={confirmDelete}
              className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 font-medium transition-colors shadow-lg shadow-red-200"
            >
              Xóa ngay
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
