import { apiClient, API_ENDPOINTS } from "./apiClient";

export interface ConsultantEducation {
  id?: number;
  degree: string;
  institution: string;
  year: number;
}

export interface ConsultantCertification {
  id?: number;
  name: string;
  issuedBy: string;
  validTill?: string;
}

export interface ConsultantSchedule {
  id?: number;
  consultantId: number;
  date: string;
  startTime: string;
  endTime: string;
}

export interface ConsultantDetails {
  id?: number;
  firstName: string;
  lastName: string;
  specialization: string;
  contact?: string;
}

/* ===================== EDUCATIONS ===================== */
export const consultantEducationsAPI = {
  getAll: async () => {
    const res = await apiClient.get(API_ENDPOINTS.CONSULTANT.EDUCATIONS.FETCH_ALL);
    return res.data;
  },
  getById: async () => {
    const res = await apiClient.get(API_ENDPOINTS.CONSULTANT.EDUCATIONS.FETCH_BY_ID);
    return res.data;
  },
  create: async (data: ConsultantEducation) => {
    const res = await apiClient.post(API_ENDPOINTS.CONSULTANT.EDUCATIONS.CREATE, data);
    return res.data;
  },
  update: async (id: number, data: ConsultantEducation) => {
    const res = await apiClient.put(API_ENDPOINTS.CONSULTANT.EDUCATIONS.UPDATE(id), data);
    return res.data;
  },
  delete: async (id: number) => {
    const res = await apiClient.delete(API_ENDPOINTS.CONSULTANT.EDUCATIONS.DELETE(id));
    return res.data;
  },
};

/* ===================== CERTIFICATIONS ===================== */
export const consultantCertificationsAPI = {
  getAll: async () => {
    const res = await apiClient.get(API_ENDPOINTS.CONSULTANT.CERTIFICATIONS.FETCH_ALL);
    return res.data;
  },
  getById: async () => {
    const res = await apiClient.get(API_ENDPOINTS.CONSULTANT.CERTIFICATIONS.FETCH_BY_ID);
    return res.data;
  },
  create: async (data: ConsultantCertification) => {
    const res = await apiClient.post(API_ENDPOINTS.CONSULTANT.CERTIFICATIONS.CREATE, data);
    return res.data;
  },
  update: async (id: number, data: ConsultantCertification) => {
    const res = await apiClient.put(API_ENDPOINTS.CONSULTANT.CERTIFICATIONS.UPDATE(id), data);
    return res.data;
  },
  delete: async (id: number) => {
    const res = await apiClient.delete(API_ENDPOINTS.CONSULTANT.CERTIFICATIONS.DELETE(id));
    return res.data;
  },
  getContactInfo: async () => {
    const res = await apiClient.get(API_ENDPOINTS.CONSULTANT.CERTIFICATIONS.CONTACT_INFO);
    return res.data;
  },
};

/* ===================== SCHEDULES ===================== */
export const consultantSchedulesAPI = {
  getAll: async () => {
    const res = await apiClient.get(API_ENDPOINTS.CONSULTANT.SCHEDULES.FETCH_ALL);
    return res.data;
  },
  getDetails: async () => {
    const res = await apiClient.get(API_ENDPOINTS.CONSULTANT.SCHEDULES.FETCH_DETAILS);
    return res.data;
  },
  create: async (data: ConsultantSchedule) => {
    const res = await apiClient.post(API_ENDPOINTS.CONSULTANT.SCHEDULES.CREATE, data);
    return res.data;
  },
  update: async (data: ConsultantSchedule) => {
    const res = await apiClient.put(API_ENDPOINTS.CONSULTANT.SCHEDULES.UPDATE, data);
    return res.data;
  },
  delete: async () => {
    const res = await apiClient.delete(API_ENDPOINTS.CONSULTANT.SCHEDULES.DELETE);
    return res.data;
  },
};

/* ===================== CONSULTANT DETAILS ===================== */
export const consultantDetailsAPI = {
  getAll: async () => {
    const res = await apiClient.get(API_ENDPOINTS.CONSULTANT.DETAILS.FETCH_ALL);
    return res.data;
  },
  getById: async (consultantId: number) => {
    const res = await apiClient.get(API_ENDPOINTS.CONSULTANT.DETAILS.FETCH_BY_ID(consultantId));
    return res.data;
  },
  getDetails: async () => {
    const res = await apiClient.get(API_ENDPOINTS.CONSULTANT.DETAILS.FETCH_DETAILS);
    return res.data;
  },
  getAvailable: async () => {
    const res = await apiClient.get(API_ENDPOINTS.CONSULTANT.DETAILS.FETCH_AVAILABLE);
    return res.data;
  },
  create: async (data: ConsultantDetails) => {
    const res = await apiClient.post(API_ENDPOINTS.CONSULTANT.DETAILS.CREATE, data);
    return res.data;
  },
  update: async (data: ConsultantDetails) => {
    const res = await apiClient.put(API_ENDPOINTS.CONSULTANT.DETAILS.UPDATE, data);
    return res.data;
  },
  delete: async () => {
    const res = await apiClient.delete(API_ENDPOINTS.CONSULTANT.DETAILS.DELETE);
    return res.data;
  },
};
