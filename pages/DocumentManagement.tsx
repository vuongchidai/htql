import React, { useState } from 'react';
import { Document, DocumentType, DocumentStatus } from '../types';
import { FileText, Plus, Search, Filter, PenTool, Sparkles, Save, Eye, Trash2 } from 'lucide-react';
import { Modal } from '../components/Modal';
import { draftDocument } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface DocumentManagementProps {
  documents: Document[];
  onAddDocument: (doc: Document) => void;
  onDeleteDocument: (id: string) => void;
}

export const DocumentManagement: React.FC<DocumentManagementProps> = ({ documents, onAddDocument, onDeleteDocument }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewDoc, setViewDoc] = useState<Document | null>(null);
  const [isDrafting, setIsDrafting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    type: DocumentType.OFFICIAL_LETTER,
    code: '',
    author: '',
    userContext: '',
    content: ''
  });

  const handleDraftContent = async () => {
    if (!formData.title) return;
    setIsDrafting(true);
    const content = await draftDocument(formData.type, formData.title, formData.userContext);
    setFormData(prev => ({ ...prev, content: content }));
    setIsDrafting(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDoc: Document = {
      id: Date.now().toString(),
      title: formData.title,
      type: formData.type,
      code: formData.code || `${Math.floor(Math.random() * 1000)}/SGD-ĐT`,
      author: formData.author || 'Sở Giáo Dục',
      date: new Date().toISOString().split('T')[0],
      status: DocumentStatus.DRAFT,
      content: formData.content
    };
    onAddDocument(newDoc);
    setIsModalOpen(false);
    setFormData({ title: '', type: DocumentType.OFFICIAL_LETTER, code: '', author: '', userContext: '', content: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quản lý Công văn & Văn bản</h1>
          <p className="text-gray-500 mt-1">Lưu trữ và soạn thảo văn bản hành chính</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span>Soạn văn bản mới</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex gap-4 bg-gray-50/50">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Tìm kiếm trích yếu văn bản..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 font-medium">
              <tr>
                <th className="px-6 py-4">Số hiệu</th>
                <th className="px-6 py-4">Trích yếu nội dung</th>
                <th className="px-6 py-4">Loại văn bản</th>
                <th className="px-6 py-4">Người ký</th>
                <th className="px-6 py-4">Ngày ban hành</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {documents.filter(d => d.title.toLowerCase().includes(searchTerm.toLowerCase())).map((doc) => (
                <tr key={doc.id} className="hover:bg-blue-50/50 transition-colors group">
                  <td className="px-6 py-4 font-mono text-gray-500">{doc.code}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900 line-clamp-1">{doc.title}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-medium">
                      <FileText size={12} />
                      {doc.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{doc.author}</td>
                  <td className="px-6 py-4 text-gray-600">{doc.date}</td>
                  <td className="px-6 py-4">
                     <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                       doc.status === DocumentStatus.PUBLISHED ? 'bg-green-100 text-green-700' : 
                       doc.status === DocumentStatus.PENDING ? 'bg-orange-100 text-orange-700' : 
                       'bg-gray-100 text-gray-700'
                     }`}>
                      {doc.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => setViewDoc(doc)}
                        className="p-1.5 hover:bg-blue-100 text-blue-600 rounded-md transition-colors"
                        title="Xem chi tiết"
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        onClick={() => onDeleteDocument(doc.id)}
                        className="p-1.5 hover:bg-red-100 text-red-600 rounded-md transition-colors"
                        title="Xóa"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {documents.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    Chưa có văn bản nào. Hãy tạo văn bản mới.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Soạn thảo văn bản mới"
        maxWidth="max-w-4xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[70vh]">
          <form onSubmit={handleSubmit} className="flex flex-col h-full gap-4 overflow-y-auto pr-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Loại văn bản</label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value as DocumentType})}
              >
                {Object.values(DocumentType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Trích yếu (Chủ đề)</label>
              <input 
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                placeholder="V/v: Hướng dẫn tổ chức kỳ thi..."
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Người ký</label>
              <input 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500"
                placeholder="Giám đốc Sở..."
                value={formData.author}
                onChange={e => setFormData({...formData, author: e.target.value})}
              />
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={18} className="text-blue-600" />
                <h4 className="font-semibold text-blue-800 text-sm">Hỗ trợ soạn thảo AI</h4>
              </div>
              <p className="text-xs text-blue-600 mb-3">Nhập các ý chính bạn muốn đưa vào văn bản, AI sẽ giúp viết thành văn bản hành chính hoàn chỉnh.</p>
              <textarea 
                className="w-full p-3 border border-blue-200 rounded-lg text-sm h-32 focus:ring-2 focus:ring-blue-200 outline-none"
                placeholder="Ví dụ: Yêu cầu các trường báo cáo tình hình bão số 3 trước 17h ngày mai. Cho học sinh nghỉ học nếu mưa lớn..."
                value={formData.userContext}
                onChange={e => setFormData({...formData, userContext: e.target.value})}
              ></textarea>
              <button 
                type="button"
                onClick={handleDraftContent}
                disabled={isDrafting || !formData.title}
                className="mt-3 w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {isDrafting ? <Sparkles className="animate-spin" size={16} /> : <PenTool size={16} />}
                {isDrafting ? 'AI đang viết...' : 'Tạo nội dung tự động'}
              </button>
            </div>

            <div className="mt-auto pt-4 border-t border-gray-100 flex justify-end gap-3">
               <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2"
              >
                <Save size={18} /> Lưu văn bản
              </button>
            </div>
          </form>

          {/* Preview Panel */}
          <div className="border border-gray-200 rounded-xl bg-gray-50 flex flex-col h-full overflow-hidden">
             <div className="bg-white border-b border-gray-200 p-3 font-medium text-gray-700 flex justify-between items-center">
                <span>Xem trước nội dung</span>
                <span className="text-xs text-gray-400">Markdown supported</span>
             </div>
             <div className="flex-1 p-6 overflow-y-auto bg-white">
                {formData.content ? (
                  <article className="prose prose-sm prose-slate max-w-none">
                    <ReactMarkdown>{formData.content}</ReactMarkdown>
                  </article>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400 text-sm">
                    <FileText size={48} className="mb-2 opacity-20" />
                    <p>Nội dung văn bản sẽ hiện ở đây</p>
                  </div>
                )}
             </div>
             <div className="p-3 bg-white border-t border-gray-200">
               <textarea 
                  className="w-full h-32 p-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400"
                  placeholder="Bạn có thể chỉnh sửa thủ công nội dung ở đây..."
                  value={formData.content}
                  onChange={e => setFormData({...formData, content: e.target.value})}
               ></textarea>
             </div>
          </div>
        </div>
      </Modal>

      {/* View Modal */}
      {viewDoc && (
        <Modal 
          isOpen={!!viewDoc} 
          onClose={() => setViewDoc(null)} 
          title="Chi tiết văn bản"
          maxWidth="max-w-3xl"
        >
          <div className="bg-white p-8 shadow-sm border border-gray-100 min-h-[60vh]">
            <div className="flex justify-between mb-8">
              <div className="text-center">
                <p className="font-bold uppercase text-sm">UBND TP. HỒ CHÍ MINH</p>
                <p className="font-bold uppercase text-sm border-b border-gray-300 pb-1 mb-1">SỞ GIÁO DỤC VÀ ĐÀO TẠO</p>
                <p className="text-sm italic text-gray-500">Số: {viewDoc.code}</p>
              </div>
              <div className="text-center">
                <p className="font-bold uppercase text-sm">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
                <p className="font-bold text-sm border-b border-gray-300 pb-1 mb-1">Độc lập - Tự do - Hạnh phúc</p>
                <p className="text-sm italic text-gray-500">TP.HCM, ngày {new Date(viewDoc.date).getDate()} tháng {new Date(viewDoc.date).getMonth() + 1} năm {new Date(viewDoc.date).getFullYear()}</p>
              </div>
            </div>
            
            <h2 className="text-center font-bold text-lg uppercase mb-6 px-12">{viewDoc.title}</h2>
            
            <div className="prose prose-sm max-w-none text-justify font-serif">
              <ReactMarkdown>{viewDoc.content}</ReactMarkdown>
            </div>

            <div className="mt-12 flex justify-end px-8">
              <div className="text-center">
                 <p className="font-bold uppercase text-sm mb-1">GIÁM ĐỐC</p>
                 <p className="text-xs italic text-gray-400 mb-8">(Đã ký)</p>
                 <p className="font-bold text-sm uppercase">{viewDoc.author}</p>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};