// API Configuration
// The API URL is loaded from .env file
// Development: http://122.166.153.170:8084
// Production: Update in .env.production before building
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://122.166.153.170:8084';

// App Configuration
export const APP_NAME = 'Petronet App';
export const APP_VERSION = '1.0.0';

// Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  USER: 'user_data',
  THEME: 'app_theme',
  LANGUAGE: 'app_language',
} as const;

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  
  // Gate Pass
  GATE_PASS: '/gate-pass',
  GATE_PASS_INWARD: '/gate-pass/inward',
  GATE_PASS_OUTWARD: '/gate-pass/outward',
  GATE_PASS_RETURNABLE: '/gate-pass/returnable',
  
  // MOC
  MOC_REQUEST: '/moc',
  MOC_APPROVAL: '/moc/approval',
  MOC_REVIEW: '/moc/review',
  MOC_CLOSURE: '/moc/closure',
  
  // Leave Management
  LEAVE: '/leave',
  LEAVE_APPLY: '/leave/apply',
  LEAVE_APPROVE: '/leave/approve',
  LEAVE_CALENDAR: '/leave/calendar',
  LEAVE_HOLIDAYS: '/leave/holidays',
  
  // Travel & Expense
  TRAVEL_REQUISITION: '/travel/requisition',
  EXPENSE_CLAIM: '/expense/claim',
  DAILY_ALLOWANCE: '/expense/daily-allowance',
  MEAL_ALLOWANCE: '/expense/meal-allowance',
  
  // HR
  EMPLOYEE_PROFILE: '/hr/employee',
  ASSET_DECLARATION: '/hr/asset-declaration',
  FORM_12C: '/hr/form-12c',
  
  // User Management
  USERS: '/users',
  ROLES: '/roles',
  PERMISSIONS: '/permissions',
  
  // Notifications
  NOTIFICATIONS: '/notifications',
  
  // Dashboard
  DASHBOARD: '/dashboard',
  DASHBOARD_STATS: '/dashboard/stats',
} as const;

// Theme Colors
export const COLORS = {
  primary: '#1E40AF',
  secondary: '#64748B',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  
  // Backgrounds
  background: '#FFFFFF',
  backgroundDark: '#1F2937',
  surface: '#F9FAFB',
  surfaceDark: '#374151',
  
  // Text
  text: '#111827',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  textDark: '#FFFFFF',
  
  // Borders
  border: '#E5E7EB',
  borderDark: '#4B5563',
} as const;

// Status Colors
export const STATUS_COLORS = {
  pending: '#F59E0B',
  approved: '#10B981',
  rejected: '#EF4444',
  draft: '#6B7280',
  inProgress: '#3B82F6',
  completed: '#10B981',
  cancelled: '#EF4444',
} as const;

// Screen Names
export const SCREENS = {
  // Auth
  LOGIN: 'Login',
  FORGOT_PASSWORD: 'ForgotPassword',
  RESET_PASSWORD: 'ResetPassword',
  
  // Main
  HOME: 'Home',
  DASHBOARD: 'Dashboard',
  NOTIFICATIONS: 'Notifications',
  PROFILE: 'Profile',
  SETTINGS: 'Settings',
  
  // Gate Pass
  GATE_PASS_LIST: 'GatePassList',
  GATE_PASS_CREATE: 'GatePassCreate',
  GATE_PASS_DETAIL: 'GatePassDetail',
  GATE_PASS_INWARD: 'GatePassInward',
  GATE_PASS_OUTWARD: 'GatePassOutward',
  GATE_PASS_RETURNABLE: 'GatePassReturnable',
  
  // MOC
  MOC_LIST: 'MocList',
  MOC_CREATE: 'MocCreate',
  MOC_DETAIL: 'MocDetail',
  MOC_APPROVAL: 'MocApproval',
  
  // Leave
  LEAVE_LIST: 'LeaveList',
  LEAVE_APPLY: 'LeaveApply',
  LEAVE_DETAIL: 'LeaveDetail',
  LEAVE_CALENDAR: 'LeaveCalendar',
  
  // Travel & Expense
  TRAVEL_LIST: 'TravelList',
  TRAVEL_CREATE: 'TravelCreate',
  EXPENSE_LIST: 'ExpenseList',
  EXPENSE_CREATE: 'ExpenseCreate',
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;

// File Upload
export const FILE_UPLOAD = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'],
  ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.pdf'],
} as const;

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'DD MMM YYYY',
  DISPLAY_TIME: 'DD MMM YYYY, HH:mm',
  API: 'YYYY-MM-DD',
  API_TIME: 'YYYY-MM-DDTHH:mm:ss',
} as const;

// Roles
export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  EMPLOYEE: 'employee',
  HR: 'hr',
  SECURITY: 'security',
  REVIEWER: 'reviewer',
  APPROVER: 'approver',
} as const;

export default {
  API_BASE_URL,
  APP_NAME,
  APP_VERSION,
  STORAGE_KEYS,
  API_ENDPOINTS,
  COLORS,
  STATUS_COLORS,
  SCREENS,
  PAGINATION,
  FILE_UPLOAD,
  DATE_FORMATS,
  ROLES,
};
