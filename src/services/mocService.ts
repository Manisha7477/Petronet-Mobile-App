import { apiService } from './apiService';

// ==================== INTERFACES ====================

export interface MOCRequest {
  moc_request_no?: string;
  title: string;
  description: string;
  station_name: string;
  station_id?: number;
  created_by: string;
  created_by_id?: number;
  date: string;
  status: string;
  category?: string;
  priority?: string;
  estimated_completion_date?: string;
  actual_completion_date?: string;
  attachments?: string[];
}

export interface MOCReview {
  moc_request_no: string;
  reviewer_id: number;
  reviewer_name: string;
  review_comments: string;
  review_status: 'Approved' | 'Rejected' | 'Pending';
  review_date: string;
  hira_assessment?: HIRAAssessment;
}

export interface HIRAAssessment {
  hazard_identification: string;
  risk_level: 'Low' | 'Medium' | 'High' | 'Critical';
  control_measures: string;
  residual_risk: string;
}

export interface MOCApproval {
  moc_request_no: string;
  approver_id: number;
  approver_name: string;
  approval_status: 'Approved' | 'Rejected';
  approval_comments: string;
  approval_date: string;
}

export interface MOCClosure {
  moc_request_no: string;
  closure_date: string;
  closure_comments: string;
  closed_by: number;
  closed_by_name: string;
  verification_status: string;
}

export interface MOCStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  draft: number;
}

// ==================== SERVICE ====================

class MOCService {
  // ===== GET MOC REQUESTS =====
  
  async getByUser(userId: number) {
    return apiService.get(`/api/MOC/GetByUser/${userId}`);
  }

  async getAll() {
    return apiService.get('/api/MOC/GetAll');
  }

  async getById(mocRequestNo: string) {
    return apiService.get(`/api/MOC/GetById/${encodeURIComponent(mocRequestNo)}`);
  }

  async getByStatus(status: string) {
    return apiService.get(`/api/MOC/GetByStatus/${status}`);
  }

  // ===== CREATE & UPDATE =====
  
  async create(data: MOCRequest) {
    return apiService.post('/api/MOC/Create', data);
  }

  async update(mocRequestNo: string, data: MOCRequest) {
    return apiService.put(`/api/MOC/Update/${encodeURIComponent(mocRequestNo)}`, data);
  }

  async saveDraft(data: MOCRequest) {
    return apiService.post('/api/MOC/SaveDraft', data);
  }

  async submit(mocRequestNo: string) {
    return apiService.post(`/api/MOC/Submit/${encodeURIComponent(mocRequestNo)}`);
  }

  // ===== REVIEW =====
  
  async getPendingReview(reviewerId: number) {
    return apiService.get(`/api/MOC/GetPendingReview/${reviewerId}`);
  }

  async submitHIRAReview(data: MOCReview) {
    return apiService.post('/api/MOC/SubmitHIRAReview', data);
  }

  async submitFinalReview(data: MOCReview) {
    return apiService.post('/api/MOC/SubmitFinalReview', data);
  }

  // ===== APPROVAL =====
  
  async getPendingApproval(approverId: number) {
    return apiService.get(`/api/MOC/GetPendingApproval/${approverId}`);
  }

  async approve(data: MOCApproval) {
    return apiService.post('/api/MOC/Approve', data);
  }

  async reject(data: MOCApproval) {
    return apiService.post('/api/MOC/Reject', data);
  }

  // ===== CLOSURE =====
  
  async getApprovedForClosure() {
    return apiService.get('/api/MOC/GetApprovedForClosure');
  }

  async submitClosure(data: MOCClosure) {
    return apiService.post('/api/MOC/SubmitClosure', data);
  }

  // ===== STATISTICS =====
  
  async getStats(userId?: number): Promise<MOCStats> {
    const endpoint = userId 
      ? `/api/MOC/GetStats/${userId}`
      : '/api/MOC/GetStats';
    return apiService.get(endpoint);
  }

  async getDashboardData(userId: number) {
    return apiService.get(`/api/MOC/GetDashboard/${userId}`);
  }

  // ===== ATTACHMENTS =====
  
  async uploadAttachment(mocRequestNo: string, file: FormData) {
    return apiService.post(
      `/api/MOC/UploadAttachment/${encodeURIComponent(mocRequestNo)}`,
      file,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
  }

  async deleteAttachment(mocRequestNo: string, attachmentId: number) {
    return apiService.delete(
      `/api/MOC/DeleteAttachment/${encodeURIComponent(mocRequestNo)}/${attachmentId}`
    );
  }

  async downloadAttachment(mocRequestNo: string, attachmentId: number) {
    return apiService.get(
      `/api/MOC/DownloadAttachment/${encodeURIComponent(mocRequestNo)}/${attachmentId}`,
      { responseType: 'blob' }
    );
  }

  // ===== FILTERS & SEARCH =====
  
  async searchMOC(searchParams: {
    query?: string;
    station?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    createdBy?: string;
  }) {
    return apiService.get('/api/MOC/Search', { params: searchParams });
  }

  // ===== EXPORT =====
  
  async exportToExcel(filters?: any) {
    return apiService.get('/api/MOC/Export', {
      params: filters,
      responseType: 'blob',
    });
  }

  async exportToPDF(mocRequestNo: string) {
    return apiService.get(
      `/api/MOC/ExportPDF/${encodeURIComponent(mocRequestNo)}`,
      { responseType: 'blob' }
    );
  }
}

export const mocService = new MOCService();