import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { School, SchoolLevel } from '../types';
import { StatCard } from '../components/StatCard';
import { Building2, Users, GraduationCap, Wallet } from 'lucide-react';

interface DashboardProps {
  schools: School[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export const Dashboard: React.FC<DashboardProps> = ({ schools }) => {
  // Aggregate data for stats
  const totalStudents = schools.reduce((acc, s) => acc + s.studentCount, 0);
  const totalTeachers = schools.reduce((acc, s) => acc + s.teacherCount, 0);
  const totalBudget = schools.reduce((acc, s) => acc + s.budget, 0);
  
  // Prepare chart data
  const studentsByLevel = Object.values(SchoolLevel).map(level => ({
    name: level,
    students: schools.filter(s => s.level === level).reduce((acc, s) => acc + s.studentCount, 0)
  }));

  const performanceDistribution = schools.map(s => ({
    name: s.name.substring(0, 15) + '...',
    score: s.performanceScore
  })).sort((a, b) => b.score - a.score).slice(0, 10); // Top 10

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Tổng quan Hệ thống Giáo dục</h1>
          <p className="text-gray-500 mt-1">Báo cáo số liệu toàn tỉnh/thành phố</p>
        </div>
        <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          Cập nhật lần cuối: {new Date().toLocaleDateString('vi-VN')}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Tổng số trường học" 
          value={schools.length} 
          icon={<Building2 size={24} />} 
          color="blue"
          trend={2.5}
        />
        <StatCard 
          title="Tổng số học sinh" 
          value={totalStudents.toLocaleString('vi-VN')} 
          icon={<GraduationCap size={24} />} 
          color="green"
          trend={1.2}
        />
        <StatCard 
          title="Đội ngũ giáo viên" 
          value={totalTeachers.toLocaleString('vi-VN')} 
          icon={<Users size={24} />} 
          color="purple"
          trend={0.5}
        />
        <StatCard 
          title="Ngân sách (Tỷ VNĐ)" 
          value={totalBudget.toFixed(1)} 
          icon={<Wallet size={24} />} 
          color="yellow"
          trend={-1.5}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Student Distribution Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Phân bố học sinh theo cấp học</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={studentsByLevel}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="students"
                >
                  {studentsByLevel.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => Number(value).toLocaleString('vi-VN')} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Top 10 Trường Điểm Thi Đua Cao Nhất</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={performanceDistribution}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="name" type="category" width={120} style={{fontSize: '12px'}} />
                <Tooltip />
                <Bar dataKey="score" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
