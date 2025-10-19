import { apiClient , API_ENDPOINTS  } from "./apiClient"; // Axios instance

/* ==============================
   📌 INTERFACES
============================== */

export interface PrescriptionMedicine {
  id?: number;
  name: string;
  dosage: string;
  quantity: number;
  instructions?: string;
}

export interface Prescription {
  id?: number;
  patientId: number;
  doctorId: number;
  issueDate: string;
  status?: string;
}

export interface Order {
  id?: number;
  prescriptionId: number;
  pharmacyId: number;
  status?: string;
  orderDate?: string;
}

export interface Pharmacy {
  id?: number;
  name: string;
  address: string;
  contactNumber: string;
  email?: string;
}

/* ==============================
   📌 PHARMACY API METHODS
============================== */

export const pharmacyAPI = {
  /* ========= 📦 Prescription Medicines ========= */
  createPrescriptionMedicine: async (data: PrescriptionMedicine) => {
    const response = await apiClient.post(
      API_ENDPOINTS.PHARMACY.PRESCRIPTION_MEDICINES.CREATE,
      data
    );
    return response.data;
  },

  updatePrescriptionMedicine: async (data: PrescriptionMedicine) => {
    const response = await apiClient.put(
      API_ENDPOINTS.PHARMACY.PRESCRIPTION_MEDICINES.UPDATE,
      data
    );
    return response.data;
  },

  fetchPrescriptionMedicineById: async (id: number) => {
    const response = await apiClient.get(
      API_ENDPOINTS.PHARMACY.PRESCRIPTION_MEDICINES.FETCH_BY_ID(id)
    );
    return response.data;
  },

  fetchPrescriptionMedicines: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.PHARMACY.PRESCRIPTION_MEDICINES.FETCH_ALL
    );
    return response.data;
  },

  deletePrescriptionMedicine: async (id: number) => {
    const response = await apiClient.delete(
      API_ENDPOINTS.PHARMACY.PRESCRIPTION_MEDICINES.DELETE(id)
    );
    return response.data;
  },

  /* ========= 📝 Prescriptions ========= */
  createPrescription: async (data: Prescription) => {
    const response = await apiClient.post(
      API_ENDPOINTS.PHARMACY.PRESCRIPTIONS.CREATE,
      data
    );
    return response.data;
  },

  reorderPrescription: async (data: { prescriptionId: number }) => {
    const response = await apiClient.post(
      API_ENDPOINTS.PHARMACY.PRESCRIPTIONS.REORDER,
      data
    );
    return response.data;
  },

  listPrescriptions: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.PHARMACY.PRESCRIPTIONS.LIST
    );
    return response.data;
  },

  fetchPrescriptionDetail: async (id: number) => {
    const response = await apiClient.get(
      API_ENDPOINTS.PHARMACY.PRESCRIPTIONS.FETCH_PRESCRIPTION_DETAIL(id)
    );
    return response.data;
  },

  updatePrescription: async (id: number, data: Prescription) => {
    const response = await apiClient.put(
      API_ENDPOINTS.PHARMACY.PRESCRIPTIONS.UPDATE(id),
      data
    );
    return response.data;
  },

  deletePrescription: async (id: number) => {
    const response = await apiClient.delete(
      API_ENDPOINTS.PHARMACY.PRESCRIPTIONS.DELETE(id)
    );
    return response.data;
  },

  /* ========= 📦 Orders ========= */
  createOrder: async (data: Order) => {
    const response = await apiClient.post(
      API_ENDPOINTS.PHARMACY.ORDERS.CREATE,
      data
    );
    return response.data;
  },

  updateOrder: async (id: number, data: Order) => {
    const response = await apiClient.put(
      API_ENDPOINTS.PHARMACY.ORDERS.UPDATE(id),
      data
    );
    return response.data;
  },

  deleteOrder: async (id: number) => {
    const response = await apiClient.delete(
      API_ENDPOINTS.PHARMACY.ORDERS.DELETE(id)
    );
    return response.data;
  },

  fetchOrders: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.PHARMACY.ORDERS.FETCH_ALL
    );
    return response.data;
  },

  fetchOrderDetails: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.PHARMACY.ORDERS.FETCH_BY_ID
    );
    return response.data;
  },

  /* ========= 🏥 Pharmacies ========= */
  createPharmacy: async (data: Pharmacy) => {
    const response = await apiClient.post(
      API_ENDPOINTS.PHARMACY.PHARMACIES.CREATE,
      data
    );
    return response.data;
  },

  updatePharmacy: async (id: number, data: Pharmacy) => {
    const response = await apiClient.put(
      API_ENDPOINTS.PHARMACY.PHARMACIES.UPDATE(id),
      data
    );
    return response.data;
  },

  deletePharmacy: async (id: number) => {
    const response = await apiClient.delete(
      API_ENDPOINTS.PHARMACY.PHARMACIES.DELETE(id)
    );
    return response.data;
  },

  fetchAllPharmacies: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.PHARMACY.PHARMACIES.FETCH_ALL
    );
    return response.data;
  },

  fetchPharmacyById: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.PHARMACY.PHARMACIES.FETCH_BY_ID
    );
    return response.data;
  },

  fetchPharmacyContactInfo: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.PHARMACY.PHARMACIES.CONTACT_INFO
    );
    return response.data;
  },
};
