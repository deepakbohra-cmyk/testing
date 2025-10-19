import { apiClient , API_ENDPOINTS } from "./apiClient";

/* ==========================================
   📌 INTERFACES
========================================== */

export interface ReportDTO {
  id?: number;
  title: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TestDTO {
  id?: number;
  name: string;
  description?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TestDocumentDTO {
  id?: number;
  testId: number;
  fileName: string;
  fileUrl: string;
  uploadedAt?: string;
}

export interface StatusUpdateRequest {
  status: string;
}

/* ==========================================
   📊 REPORTS MANAGEMENT API
========================================== */

export const reportsAPI = {
  /* -------- 📄 Report CRUD -------- */
  createReport: async (data: ReportDTO) => {
    const response = await apiClient.post(
      API_ENDPOINTS.REPORTS.REPORTS_MANAGEMENT.CREATE,
      data
    );
    return response.data;
  },

  updateReport: async (id: number, data: ReportDTO) => {
    const response = await apiClient.put(
      API_ENDPOINTS.REPORTS.REPORTS_MANAGEMENT.UPDATE(id),
      data
    );
    return response.data;
  },

  deleteReport: async (id: number) => {
    const response = await apiClient.delete(
      API_ENDPOINTS.REPORTS.REPORTS_MANAGEMENT.DELETE(id)
    );
    return response.data;
  },

  fetchReportById: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.REPORTS.REPORTS_MANAGEMENT.FETCH_BY_ID
    );
    return response.data;
  },

  fetchAllReports: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.REPORTS.REPORTS_MANAGEMENT.FETCH_ALL
    );
    return response.data;
  },

  /* -------- 🧪 Tests CRUD -------- */
  createTest: async (data: TestDTO) => {
    const response = await apiClient.post(
      API_ENDPOINTS.REPORTS.TESTS_MANAGEMENT.CREATE,
      data
    );
    return response.data;
  },

  updateTest: async (data: TestDTO) => {
    const response = await apiClient.put(
      API_ENDPOINTS.REPORTS.TESTS_MANAGEMENT.UPDATE,
      data
    );
    return response.data;
  },

  deleteTest: async () => {
    const response = await apiClient.delete(
      API_ENDPOINTS.REPORTS.TESTS_MANAGEMENT.DELETE
    );
    return response.data;
  },

  fetchTestById: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.REPORTS.TESTS_MANAGEMENT.FETCH_BY_ID
    );
    return response.data;
  },

  fetchAllTests: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.REPORTS.TESTS_MANAGEMENT.FETCH_ALL
    );
    return response.data;
  },

  /* -------- 📎 Test Attachments -------- */
  uploadAttachment: async (testId: number, file: FormData) => {
    const response = await apiClient.post(
      API_ENDPOINTS.REPORTS.TESTS_MANAGEMENT.UPLOAD_ATTACHMENT(testId),
      file,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  replaceAttachment: async (id: number, file: FormData) => {
    const response = await apiClient.put(
      API_ENDPOINTS.REPORTS.TESTS_MANAGEMENT.REPLACE_ATTACHMENT(id),
      file,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  deleteAttachment: async (documentId: number) => {
    const response = await apiClient.delete(
      API_ENDPOINTS.REPORTS.TESTS_MANAGEMENT.DELETE_ATTACHMENT(documentId)
    );
    return response.data;
  },

  /* -------- 🟡 Test Status -------- */
  updateTestStatus: async (testId: number, data: StatusUpdateRequest) => {
    const response = await apiClient.patch(
      API_ENDPOINTS.REPORTS.TESTS_MANAGEMENT.UPDATE_STATUS(testId),
      data
    );
    return response.data;
  },

  /* -------- 📑 Test Documents CRUD -------- */
  createTestDocument: async (data: TestDocumentDTO) => {
    const response = await apiClient.post(
      API_ENDPOINTS.REPORTS.TEST_DOCUMENTS.CREATE,
      data
    );
    return response.data;
  },

  updateTestDocument: async (id: number, data: TestDocumentDTO) => {
    const response = await apiClient.put(
      API_ENDPOINTS.REPORTS.TEST_DOCUMENTS.UPDATE(id),
      data
    );
    return response.data;
  },

  deleteTestDocument: async (id: number) => {
    const response = await apiClient.delete(
      API_ENDPOINTS.REPORTS.TEST_DOCUMENTS.DELETE(id)
    );
    return response.data;
  },

  fetchTestDocumentById: async (id: number) => {
    const response = await apiClient.get(
      API_ENDPOINTS.REPORTS.TEST_DOCUMENTS.FETCH_BY_ID(id)
    );
    return response.data;
  },

  fetchAllTestDocuments: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.REPORTS.TEST_DOCUMENTS.FETCH_ALL
    );
    return response.data;
  },

  fetchDocumentsByTestId: async (testId: number) => {
    const response = await apiClient.get(
      API_ENDPOINTS.REPORTS.TEST_DOCUMENTS.FETCH_BY_TEST_ID(testId)
    );
    return response.data;
  },
};
