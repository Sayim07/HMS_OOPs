/// <reference types="vite/client" />
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api`
  : '/api';

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Patient types
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  contactNumber: string;
  disease: string;
  bloodGroup: string;
  assignedDoctorId: string;
  roomType: string;
  daysAdmitted: number;
  dailyRoomRate: number;
  medicineCharges: number;
  labCharges: number;
  isAdmitted: boolean;
}

// Doctor types
export interface Doctor {
  id: string;
  name: string;
  age: number;
  gender: string;
  contactNumber: string;
  specialization: string;
  qualification: string;
  consultationFee: number;
  department: string;
  experienceYears: number;
}

// Appointment types
export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  timeSlot: string;
  reason: string;
  status: string;
}

// Patient API
export const patientApi = {
  getAll: () => api.get<Patient[]>('/patients'),
  getById: (id: string) => api.get<Patient>(`/patients/${id}`),
  create: (data: Omit<Patient, 'id'>) => api.post<Patient>('/patients', data),
  update: (id: string, data: Patient) => api.put<Patient>(`/patients/${id}`, data),
  discharge: (id: string) => api.patch(`/patients/${id}/discharge`),
  search: (q: string) => api.get<Patient[]>(`/patients/search?q=${encodeURIComponent(q)}`),
  getBill: (id: string) => api.get(`/patients/${id}/bill`),
};

// Doctor API
export const doctorApi = {
  getAll: () => api.get<Doctor[]>('/doctors'),
  getById: (id: string) => api.get<Doctor>(`/doctors/${id}`),
  create: (data: Omit<Doctor, 'id'>) => api.post<Doctor>('/doctors', data),
  update: (id: string, data: Doctor) => api.put<Doctor>(`/doctors/${id}`, data),
  getDepartments: () => api.get<string[]>('/doctors/departments'),
  search: (q: string) => api.get<Doctor[]>(`/doctors/search?q=${encodeURIComponent(q)}`),
};

// Appointment API
export const appointmentApi = {
  getAll: () => api.get<Appointment[]>('/appointments'),
  getById: (id: string) => api.get<Appointment>(`/appointments/${id}`),
  create: (data: Omit<Appointment, 'id'>) => api.post<Appointment>('/appointments', data),
  updateStatus: (id: string, status: string) =>
    api.patch(`/appointments/${id}/status`, { status }),
  delete: (id: string) => api.delete(`/appointments/${id}`),
  getByDoctor: (doctorId: string) => api.get<Appointment[]>(`/appointments/doctor/${doctorId}`),
  getByPatient: (patientId: string) => api.get<Appointment[]>(`/appointments/patient/${patientId}`),
};
