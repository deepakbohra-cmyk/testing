import axios from "axios";

export const API_CONFIG = {
  BASE_URL: `${import.meta.env.VITE_BASEURL}/neuromed`,
  TIMEOUT: 10000,
  HEADERS: {
    "Content-Type": "application/json",
  },
};

export const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwtToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/api/login",
    REGISTER: "/auth/api/register",
    GET: "/auth/api/profile",
    PUT: "/auth/api/profile",
    DELETE: "/auth/api/deactivate",
  },

  APPOINTMENTS: {
    MEDICALS: {
      UPDATE_DETAILS: "/appointments/api/appointment-medical-details/update",
      CREATE_DETAILS: "/appointments/api/appointment-medical-details/create",
      GET_DETAILS_BY_ID: (id: number) =>
        `/appointments/api/appointment-medical-details/${id}`,
      FETCH_DETAILS: "/appointments/api/appointment-medical-details/fetch",
      DELETE_DETAILS_BY_ID: (id: number) =>
        `/appointments/api/appointment-medical-details/${id}`,
    },
    APPOINTMENT: {
      UPDATE: "/appointments/api/update",
      CREATE: "/appointments/api/create",
      DELETE: "/appointments/api/delete",
      LIST: "/appointments/api/list",
      FETCH: "/appointments/api/fetch",
      DETAILS: "/appointments/api/fetchAppointmentDetails",
      CONTACT: "/appointments/api/contact-us",
    },
    ADDRESS: {
      UPDATE: "/appointments/api/addresses/update",
      CREATE: "/appointments/api/addresses/createAppointment",
      FETCH: "/appointments/api/addresses/fetch",
      DELETE: "/appointments/api/addresses/delete",
    },
    DETAILS: {
      FETCH: (id: number) =>
        `/appointments/api/appointment-other-details/${id}`,
      UPDATE: (id: number) =>
        `/appointments/api/appointment-other-details/${id}`,
      DELETE: (id: number) =>
        `/appointments/api/appointment-other-details/${id}`,
      UPLOAD_DOCUMENTS: (id: number) =>
        `/appointments/api/appointment-other-details/${id}/upload-documents`,
      CREATE: "/appointments/api/appointment-other-details/create",
      LIST: "/appointments/api/appointment-other-details/list",
    },
    TIME_SLOT: {
      AVAILABILITY: (slotId: number) =>
        `/appointments/api/time-slots/${slotId}/availability`,
      CREATE: "/appointments/api/time-slots/create-schedule",
      GET_SLOT_BY_ID: (id: number) => `/appointments/api/time-slots/${id}`,
      LIST: "/appointments/api/time-slots/all",
    },
  },

  BILLING: {
    HISTORY_BY_ID: (patientId: number) => `/billing/api/history/${patientId}`,
    UPDATE: "/billing/api/billings/update",
    CREATE: "/billing/api/billings/billing",
    GET_BY_ID: (id: number) => `/billing/api/billings/${id}`,
    FETCH: "/billing/api/billings/fetchBilling",
    GET_RECORDS: "/billing/api/billings/billings",
    DELETE: (id: number) => `/billing/api/billings/delete/${id}`,
  },

  CONSULTANT: {
    EDUCATIONS: {
      CREATE: "/consultants/api/educations",
      UPDATE: (id: number) => `/consultants/api/educations/${id}`,
      DELETE: (id: number) => `/consultants/api/educations/${id}`,
      FETCH_ALL: "/consultants/api/educations",
      FETCH_BY_ID: "/consultants/api/educations/fetch",
    },

    CERTIFICATIONS: {
      CREATE: "/consultants/api/createCertification",
      UPDATE: (id: number) => `/consultants/api/${id}`,
      DELETE: (id: number) => `/consultants/api/${id}`,
      FETCH_ALL: "/consultants/api/consultants",
      FETCH_BY_ID: "/consultants/api/fetchCertification",
      CONTACT_INFO: "/consultants/api/contact-info",
    },

    SCHEDULES: {
      CREATE: "/consultants/api/schedules/create",
      UPDATE: "/consultants/api/schedules/update",
      DELETE: "/consultants/api/schedules/delete",
      FETCH_ALL: "/consultants/api/schedules/fetch",
      FETCH_DETAILS: "/consultants/api/schedules/fetchScheduleDetails",
    },

    DETAILS: {
      CREATE: "/consultants/api/create",
      UPDATE: "/consultants/api/update",
      DELETE: "/consultants/api/delete",
      FETCH_ALL: "/consultants/api/list",
      FETCH_BY_ID: (consultantId: number) =>
        `/consultants/api/fetch/${consultantId}`,
      FETCH_DETAILS: "/consultants/api/fetchConsultantDetails",
      FETCH_AVAILABLE: "/consultants/api/availableConsultants",
    },
  },

  PATIENTS: {
    TREATMENTS: {
      CREATE: "/patients/api/treatments/create",
      UPDATE: (id: number) => `/patients/api/treatments/${id}`,
      DELETE: (id: number) => `/patients/api/treatments/${id}`,
      FETCH_ALL: "/patients/api/treatments",
      FETCH_BY_ID: (id: number) => `/patients/api/treatments/${id}`,
    },

    REQUESTS: {
      CREATE: "/patients/api/requests/create",
      UPDATE: (id: number) => `/patients/api/requests/${id}`,
      DELETE: (id: number) => `/patients/api/requests/${id}`,
      FETCH_BY_ID: (id: number) => `/patients/api/requests/${id}`,
      LIST_BY_PATIENT_ID: (patientId: number) =>
        `/patients/api/requests/list/${patientId}`,

      TRANSFERS: {
        LIST_ALL: "/patients/api/requests/transfers",
        DETAILS: (transferId: number) =>
          `/patients/api/requests/transfers/${transferId}`,
        APPROVE: (transferId: number) =>
          `/patients/api/requests/transfers/${transferId}/approve`,
        REJECT: (transferId: number) =>
          `/patients/api/requests/transfers/${transferId}/reject`,
      },
    },

    MEDICAL_DETAILS: {
      CREATE: "/patients/api/medical/create",
      UPDATE: (id: number) => `/patients/api/medical/${id}`,
      DELETE: (id: number) => `/patients/api/medical/${id}`,
      FETCH_ALL: "/patients/api/medical/list",
      FETCH_BY_ID: (id: number) => `/patients/api/medical/${id}`,
    },

    PATIENT: {
      CREATE: "/patients/api/create",
      UPDATE: (id: number) => `/patients/api/${id}`,
      DELETE: (id: number) => `/patients/api/${id}`,
      FETCH_ALL: "/patients/api/patients",
      FETCH_BY_ID: "/patients/api/fetch",
      CONTACT_INFO: "/patients/api/contact-info",
    },

    FAMILY_PROFILES: {
      INVITE: "/patients/api/profile/family/invite",
      CREATE: "/patients/api/profile/family/create",
      LIST_BY_PATIENT_ID: (patientId: number) =>
        `/patients/api/profile/family/list/${patientId}`,
    },

    GP_DETAILS: {
      CREATE: "/patients/api/gp-details/create",
      UPDATE: (id: number) => `/patients/api/gp-details/${id}`,
      DELETE: (id: number) => `/patients/api/gp-details/${id}`,
      FETCH_ALL: "/patients/api/gp-details",
      FETCH_BY_ID: (id: number) => `/patients/api/gp-details/${id}`,
    },
  },

  PHARMACY: {
    PRESCRIPTION_MEDICINES: {
      CREATE: "/pharmacy/api/prescription-medicines/create",
      UPDATE: "/pharmacy/api/prescription-medicines/update",
      FETCH_BY_ID: (id: number) => `/pharmacy/api/prescription-medicines/${id}`,
      FETCH_BY_CORRELATION:
        "/pharmacy/api/prescription-medicines/fetch-prescription",
      FETCH_ALL: "/pharmacy/api/prescription-medicines/all",
      DELETE: (id: number) =>
        `/pharmacy/api/prescription-medicines/delete/${id}`,
    },

    PRESCRIPTIONS: {
      CREATE: "/pharmacy/api/prescriptions/createPrescription",
      REORDER: "/pharmacy/api/reorder",
      LIST: "/pharmacy/api/list",
      FETCH_BY_ID: (id: number) => `/pharmacy/api/detail/${id}`,
      FETCH_PRESCRIPTION_DETAIL: (id: number) =>
        `/pharmacy/api/prescriptions/prescriptionDetail/${id}`,
      FETCH_BY_PRESCRIPTION_ID: (id: number) =>
        `/pharmacy/api/prescriptions/getPrescription/${id}`,
      FETCH_ALL: "/pharmacy/api/prescriptions/fetchPrescription",
      UPDATE: (id: number) => `/pharmacy/api/prescriptions/${id}`,
      DELETE: (id: number) => `/pharmacy/api/prescriptions/${id}`,
    },

    ORDERS: {
      CREATE: "/pharmacy/api/orders",
      UPDATE: (id: number) => `/pharmacy/api/orders/${id}`,
      DELETE: (id: number) => `/pharmacy/api/orders/${id}`,
      FETCH_ALL: "/pharmacy/api/orders",
      FETCH_BY_ID: "/pharmacy/api/orders/fetch",
    },

    PHARMACIES: {
      CREATE: "/pharmacy/api/pharmacies/createPharmacy",
      UPDATE: (id: number) => `/pharmacy/api/pharmacies/${id}`,
      DELETE: (id: number) => `/pharmacy/api/pharmacies/${id}`,
      FETCH_BY_ID: "/pharmacy/api/pharmacies/fetch",
      FETCH_ALL: "/pharmacy/api/pharmacies/fetchPharmacies",
      CONTACT_INFO: "/pharmacy/api/pharmacies/contact-info",
    },
  },

  REPORTS: {
    REPORTS_MANAGEMENT: {
      CREATE: "/reports/api/reports/createReport",
      UPDATE: (id: number) => `/reports/api/reports/${id}`,
      DELETE: (id: number) => `/reports/api/reports/${id}`,
      FETCH_BY_ID: "/reports/api/reports/fetch",
      FETCH_ALL: "/reports/api/reports/fetchReports",
    },

    TESTS_MANAGEMENT: {
      CREATE: "/reports/api/tests/createTests",
      UPDATE: "/reports/api/tests/updateTests",
      DELETE: "/reports/api/tests/deleteTests",
      FETCH_BY_ID: "/reports/api/tests/fetchTests",
      FETCH_ALL: "/reports/api/tests/allTests",
      CREATE_TEST: "/reports/api/tests/createTests",
      UPLOAD_ATTACHMENT: (testId: number) =>
        `/reports/api/${testId}/attachments`,
      DELETE_ATTACHMENT: (documentId: number) =>
        `/reports/api/attachments/${documentId}`,
      REPLACE_ATTACHMENT: (id: number) => `/reports/api/attachments/${id}`,
      UPDATE_STATUS: (testId: number) => `/reports/api/${testId}/status`,
    },

    TEST_DOCUMENTS: {
      CREATE: "/reports/api/test-documents",
      UPDATE: (id: number) => `/reports/api/test-documents/${id}`,
      DELETE: (id: number) => `/reports/api/test-documents/${id}`,
      FETCH_BY_ID: (id: number) => `/reports/api/test-documents/${id}`,
      FETCH_ALL: "/reports/api/test-documents",
      FETCH_BY_TEST_ID: (testId: number) =>
        `/reports/api/test-documents/by-test/${testId}`,
    },
  },
};
