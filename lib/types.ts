export type Role = "customer" | "admin";
export type AppointmentStatus = "pending" | "confirmed" | "cancelled";

export interface Service {
  _id: string;
  serviceName: string;
  category: string;
  description: string;
  price: number;
  duration: number;
  image: string;
  status: "active" | "inactive";
  createdAt: string;
}

export interface Appointment {
  _id: string;
  appointmentDate: string;
  timeSlot: string;
  message: string;
  servicePrice: number;
  paymentStatus: "unpaid" | "paid";
  status: AppointmentStatus;
  createdAt: string;
  service?: {
    serviceName: string;
    image: string;
    category: string;
    duration: number;
  };
  customer?: { name: string; email: string; image?: string; phone?: string };
}

export interface Transaction {
  _id: string;
  amount: number;
  currency: string;
  stripeSessionId: string;
  status: "paid" | "failed";
  createdAt: string;
  appointment?: { appointmentDate: string; timeSlot: string };
  service?: { serviceName: string };
  customer?: { name: string; email: string };
}

export interface UserRow {
  _id: string;
  name: string;
  email: string;
  image: string;
  phone: string;
  role?: Role;
  isBlocked: boolean;
  createdAt?: string;
}
