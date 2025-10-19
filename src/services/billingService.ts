import { apiClient, API_ENDPOINTS } from "./apiClient";

export interface BillingRecord {
  id?: number;
  patientId: number;
  appointmentId?: number;
  amount: number;
  paymentStatus: string;
  billingDate?: string;
  details?: string;
}

export interface BillingHistory {
  id: number;
  patientId: number;
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  createdAt: string;
  updatedAt: string;
}

export const billingAPI = {
    
  getBillingHistoryByPatientId: async (patientId: number) => {
    const response = await apiClient.get(
      API_ENDPOINTS.BILLING.HISTORY_BY_ID(patientId)
    );
    return response.data;
  },

  createBillingRecord: async (data: BillingRecord) => {
    const response = await apiClient.post(
      API_ENDPOINTS.BILLING.CREATE,
      data
    );
    return response.data;
  },

  updateBillingRecord: async (data: BillingRecord) => {
    const response = await apiClient.put(
      API_ENDPOINTS.BILLING.UPDATE,
      data
    );
    return response.data;
  },

  getBillingById: async (id: number) => {
    const response = await apiClient.get(
      API_ENDPOINTS.BILLING.GET_BY_ID(id)
    );
    return response.data;
  },

  fetchBilling: async () => {
    const response = await apiClient.get(API_ENDPOINTS.BILLING.FETCH);
    return response.data;
  },

  getAllBillingRecords: async () => {
    const response = await apiClient.get(API_ENDPOINTS.BILLING.GET_RECORDS);
    return response.data;
  },

  deleteBillingRecord: async (id: number) => {
    const response = await apiClient.delete(
      API_ENDPOINTS.BILLING.DELETE(id)
    );
    return response.data;
  },
};
