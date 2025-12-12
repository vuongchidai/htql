import React from 'react';

export enum SchoolLevel {
  PRIMARY = 'Tiểu học',
  SECONDARY = 'Trung học cơ sở',
  HIGH_SCHOOL = 'Trung học phổ thông',
  CONTINUING_ED = 'Giáo dục thường xuyên'
}

export enum SchoolStatus {
  ACTIVE = 'Đang hoạt động',
  UNDER_CONSTRUCTION = 'Đang sửa chữa',
  SUSPENDED = 'Tạm dừng'
}

export interface School {
  id: string;
  name: string;
  district: string;
  level: SchoolLevel;
  principal: string;
  studentCount: number;
  teacherCount: number;
  status: SchoolStatus;
  budget: number; // in billion VND
  performanceScore: number; // 0-100
}

export enum DocumentType {
  OFFICIAL_LETTER = 'Công văn',
  DECISION = 'Quyết định',
  REPORT = 'Báo cáo',
  ANNOUNCEMENT = 'Thông báo'
}

export enum DocumentStatus {
  DRAFT = 'Dự thảo',
  PENDING = 'Chờ duyệt',
  PUBLISHED = 'Đã ban hành'
}

export interface Document {
  id: string;
  code: string; // Số hiệu văn bản
  title: string;
  type: DocumentType;
  content: string;
  author: string;
  date: string;
  status: DocumentStatus;
}

export interface StatCardProps {
  title: string;
  value: string | number;
  trend?: number;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}