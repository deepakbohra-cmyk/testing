import { apiClient, API_ENDPOINTS } from "./apiClient";

/* ========================
   🧾 INTERFACES / TYPES
======================== */
export interface Treatment {
  id?: number;
  treatmentName: string;
  description?: string;
}

export interface Request {
  id?: number;
  patientId?: number;
  details?: string;
}

export interface MedicalDetail {
  id?: number;
  patientId: number;
  allergies?: string;
  history?: string;
}

export interface Patient {
  id?: number;
  firstName: string;
  lastName: string;
  age?: number;
  contactInfo?: string;
}

export interface FamilyProfile {
  id?: number;
  patientId: number;
  email: string;
}

export interface GPDetails {
  id?: number;
  name: string;
  clinic: string;
  phone: string;
}

/* ========================
   🩺 TREATMENTS API
======================== */
export const treatmentsAPI = {
  getAll: async () =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.TREATMENTS.FETCH_ALL)).data,

  getById: async (id: number) =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.TREATMENTS.FETCH_BY_ID(id))).data,

  create: async (data: Treatment) =>
    (await apiClient.post(API_ENDPOINTS.PATIENTS.TREATMENTS.CREATE, data)).data,

  update: async (id: number, data: Treatment) =>
    (await apiClient.put(API_ENDPOINTS.PATIENTS.TREATMENTS.UPDATE(id), data)).data,

  delete: async (id: number) =>
    (await apiClient.delete(API_ENDPOINTS.PATIENTS.TREATMENTS.DELETE(id))).data,
};

/* ========================
   📨 REQUESTS API
======================== */
export const patientRequestsAPI = {
  getById: async (id: number) =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.REQUESTS.FETCH_BY_ID(id))).data,

  create: async (data: Request) =>
    (await apiClient.post(API_ENDPOINTS.PATIENTS.REQUESTS.CREATE, data)).data,

  update: async (id: number, data: Request) =>
    (await apiClient.put(API_ENDPOINTS.PATIENTS.REQUESTS.UPDATE(id), data)).data,

  delete: async (id: number) =>
    (await apiClient.delete(API_ENDPOINTS.PATIENTS.REQUESTS.DELETE(id))).data,

  listByPatientId: async (patientId: number) =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.REQUESTS.LIST_BY_PATIENT_ID(patientId))).data,

  transfers: {
    listAll: async () =>
      (await apiClient.get(API_ENDPOINTS.PATIENTS.REQUESTS.TRANSFERS.LIST_ALL)).data,

    details: async (transferId: number) =>
      (await apiClient.get(API_ENDPOINTS.PATIENTS.REQUESTS.TRANSFERS.DETAILS(transferId))).data,

    approve: async (transferId: number) =>
      (await apiClient.put(API_ENDPOINTS.PATIENTS.REQUESTS.TRANSFERS.APPROVE(transferId))).data,

    reject: async (transferId: number) =>
      (await apiClient.put(API_ENDPOINTS.PATIENTS.REQUESTS.TRANSFERS.REJECT(transferId))).data,
  },
};

/* ========================
   🏥 MEDICAL DETAILS API
======================== */
export const medicalDetailsAPI = {
  getAll: async () =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.MEDICAL_DETAILS.FETCH_ALL)).data,

  getById: async (id: number) =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.MEDICAL_DETAILS.FETCH_BY_ID(id))).data,

  create: async (data: MedicalDetail) =>
    (await apiClient.post(API_ENDPOINTS.PATIENTS.MEDICAL_DETAILS.CREATE, data)).data,

  update: async (id: number, data: MedicalDetail) =>
    (await apiClient.put(API_ENDPOINTS.PATIENTS.MEDICAL_DETAILS.UPDATE(id), data)).data,

  delete: async (id: number) =>
    (await apiClient.delete(API_ENDPOINTS.PATIENTS.MEDICAL_DETAILS.DELETE(id))).data,
};

/* ========================
   👤 PATIENTS API
======================== */
export const patientsAPI = {
  getAll: async () =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.PATIENT.FETCH_ALL)).data,

  getById: async () =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.PATIENT.FETCH_BY_ID)).data,

  create: async (data: Patient) =>
    (await apiClient.post(API_ENDPOINTS.PATIENTS.PATIENT.CREATE, data)).data,

  update: async (id: number, data: Patient) =>
    (await apiClient.put(API_ENDPOINTS.PATIENTS.PATIENT.UPDATE(id), data)).data,

  delete: async (id: number) =>
    (await apiClient.delete(API_ENDPOINTS.PATIENTS.PATIENT.DELETE(id))).data,

  contactInfo: async () =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.PATIENT.CONTACT_INFO)).data,
};

/* ========================
   👨‍👩‍👧 FAMILY PROFILES API
======================== */
export const familyProfilesAPI = {
  invite: async (data: any) =>
    (await apiClient.post(API_ENDPOINTS.PATIENTS.FAMILY_PROFILES.INVITE, data)).data,

  create: async (data: FamilyProfile) =>
    (await apiClient.post(API_ENDPOINTS.PATIENTS.FAMILY_PROFILES.CREATE, data)).data,

  listByPatientId: async (patientId: number) =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.FAMILY_PROFILES.LIST_BY_PATIENT_ID(patientId))).data,
};

/* ========================
   🩺 GP DETAILS API
======================== */
export const gpDetailsAPI = {
  getAll: async () =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.GP_DETAILS.FETCH_ALL)).data,

  getById: async (id: number) =>
    (await apiClient.get(API_ENDPOINTS.PATIENTS.GP_DETAILS.FETCH_BY_ID(id))).data,

  create: async (data: GPDetails) =>
    (await apiClient.post(API_ENDPOINTS.PATIENTS.GP_DETAILS.CREATE, data)).data,

  update: async (id: number, data: GPDetails) =>
    (await apiClient.put(API_ENDPOINTS.PATIENTS.GP_DETAILS.UPDATE(id), data)).data,

  delete: async (id: number) =>
    (await apiClient.delete(API_ENDPOINTS.PATIENTS.GP_DETAILS.DELETE(id))).data,
};
