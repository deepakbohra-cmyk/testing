import { apiClient, API_ENDPOINTS } from "./apiClient";

interface AppointmentMedicalDetails {
  id?: number;
  patientId: number;
  doctorId: number;
  symptoms: string;
  diagnosis?: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface Appointment {
  id?: number;
  patientId: number;
  doctorId: number;
  date: string;
  timeSlotId: number;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AppointmentAddress {
  id?: number;
  appointmentId: number;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zip: string;
}

interface AppointmentOtherDetails {
  id?: number;
  appointmentId: number;
  details: string;
}

interface TimeSlot {
  id?: number;
  startTime: string;
  endTime: string;
  availability: boolean;
}

export const appointmentAPI = {
  createMedicalDetails: async (data: AppointmentMedicalDetails) => {
    const response = await apiClient.post(
      API_ENDPOINTS.APPOINTMENTS.MEDICALS.CREATE_DETAILS,
      data
    );
    return response.data;
  },

  updateMedicalDetails: async (data: AppointmentMedicalDetails) => {
    const response = await apiClient.put(
      API_ENDPOINTS.APPOINTMENTS.MEDICALS.UPDATE_DETAILS,
      data
    );
    return response.data;
  },

  getMedicalDetailsById: async (id: number) => {
    const response = await apiClient.get(
      API_ENDPOINTS.APPOINTMENTS.MEDICALS.GET_DETAILS_BY_ID(id)
    );
    return response.data;
  },

  fetchMedicalDetails: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.APPOINTMENTS.MEDICALS.FETCH_DETAILS
    );
    return response.data;
  },

  deleteMedicalDetailsById: async (id: number) => {
    const response = await apiClient.delete(
      API_ENDPOINTS.APPOINTMENTS.MEDICALS.DELETE_DETAILS_BY_ID(id)
    );
    return response.data;
  },

  createAppointment: async (data: Appointment) => {
    const response = await apiClient.post(
      API_ENDPOINTS.APPOINTMENTS.APPOINTMENT.CREATE,
      data
    );
    return response.data;
  },

  updateAppointment: async (data: Appointment) => {
    const response = await apiClient.put(
      API_ENDPOINTS.APPOINTMENTS.APPOINTMENT.UPDATE,
      data
    );
    return response.data;
  },

  deleteAppointment: async () => {
    const response = await apiClient.delete(
      API_ENDPOINTS.APPOINTMENTS.APPOINTMENT.DELETE
    );
    return response.data;
  },

  listAppointments: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.APPOINTMENTS.APPOINTMENT.LIST
    );
    return response.data;
  },

  fetchAppointment: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.APPOINTMENTS.APPOINTMENT.FETCH
    );
    return response.data;
  },

  fetchAppointmentDetails: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.APPOINTMENTS.APPOINTMENT.DETAILS
    );
    return response.data;
  },

  contactUs: async (data: any) => {
    const response = await apiClient.post(
      API_ENDPOINTS.APPOINTMENTS.APPOINTMENT.CONTACT,
      data
    );
    return response.data;
  },

  // Appointment Addresses
  createAddress: async (data: AppointmentAddress) => {
    const response = await apiClient.post(
      API_ENDPOINTS.APPOINTMENTS.ADDRESS.CREATE,
      data
    );
    return response.data;
  },

  updateAddress: async (data: AppointmentAddress) => {
    const response = await apiClient.put(
      API_ENDPOINTS.APPOINTMENTS.ADDRESS.UPDATE,
      data
    );
    return response.data;
  },

  fetchAddresses: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.APPOINTMENTS.ADDRESS.FETCH
    );
    return response.data;
  },

  deleteAddress: async () => {
    const response = await apiClient.delete(
      API_ENDPOINTS.APPOINTMENTS.ADDRESS.DELETE
    );
    return response.data;
  },

  // Appointment Other Details
  createOtherDetails: async (data: AppointmentOtherDetails) => {
    const response = await apiClient.post(
      API_ENDPOINTS.APPOINTMENTS.DETAILS.CREATE,
      data
    );
    return response.data;
  },

  updateOtherDetails: async (id: number, data: AppointmentOtherDetails) => {
    const response = await apiClient.put(
      API_ENDPOINTS.APPOINTMENTS.DETAILS.UPDATE(id),
      data
    );
    return response.data;
  },

  deleteOtherDetails: async (id: number) => {
    const response = await apiClient.delete(
      API_ENDPOINTS.APPOINTMENTS.DETAILS.DELETE(id)
    );
    return response.data;
  },

  fetchOtherDetailsById: async (id: number) => {
    const response = await apiClient.get(
      API_ENDPOINTS.APPOINTMENTS.DETAILS.FETCH(id)
    );
    return response.data;
  },

  uploadOtherDetailsDocuments: async (id: number, formData: FormData) => {
    const response = await apiClient.post(
      API_ENDPOINTS.APPOINTMENTS.DETAILS.UPLOAD_DOCUMENTS(id),
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    return response.data;
  },

  listOtherDetails: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.APPOINTMENTS.DETAILS.LIST
    );
    return response.data;
  },

  // Time Slots
  createTimeSlot: async (data: TimeSlot) => {
    const response = await apiClient.post(
      API_ENDPOINTS.APPOINTMENTS.TIME_SLOT.CREATE,
      data
    );
    return response.data;
  },

  updateTimeSlotAvailability: async (
    slotId: number,
    data: { availability: boolean }
  ) => {
    const response = await apiClient.put(
      API_ENDPOINTS.APPOINTMENTS.TIME_SLOT.AVAILABILITY(slotId),
      data
    );
    return response.data;
  },

  getTimeSlotById: async (id: number) => {
    const response = await apiClient.get(
      API_ENDPOINTS.APPOINTMENTS.TIME_SLOT.GET_SLOT_BY_ID(id)
    );
    return response.data;
  },

  listTimeSlots: async () => {
    const response = await apiClient.get(
      API_ENDPOINTS.APPOINTMENTS.TIME_SLOT.LIST
    );
    return response.data;
  },
};
