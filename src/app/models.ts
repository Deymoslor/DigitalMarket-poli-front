export interface ServiceItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  highlight?: string;
}

export interface BookingRecord {
  id: number;
  serviceId: number;
  serviceName: string;
  customer: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  address: string;
  details: string;
  status: string;
  createdAt: string;
}

export interface ContactRecord {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface BookingDraft {
  customer: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  address: string;
  details: string;
}
