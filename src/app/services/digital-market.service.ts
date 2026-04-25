import { Injectable } from '@angular/core';
import { BookingDraft, BookingRecord, ContactRecord, ServiceItem } from '../models';
import { SERVICE_CATALOG } from '../data/services.data';

@Injectable({
  providedIn: 'root'
})
export class DigitalMarketService {
  private readonly favoriteKey = 'digitalMarketFavorites';
  private readonly bookingKey = 'digitalMarketBookings';
  private readonly contactKey = 'digitalMarketContacts';

  getServices(): ServiceItem[] {
    return SERVICE_CATALOG;
  }

  getFeaturedServices(): ServiceItem[] {
    return SERVICE_CATALOG.slice(0, 3);
  }

  getServiceById(id: number): ServiceItem | undefined {
    return SERVICE_CATALOG.find((service) => service.id === id);
  }

  getCategories(): string[] {
    return ['Todos', ...new Set(SERVICE_CATALOG.map((service) => service.category))];
  }

  getFavoriteIds(): number[] {
    return this.read<number[]>(this.favoriteKey, []);
  }

  getFavoriteServices(): ServiceItem[] {
    const favoriteIds = this.getFavoriteIds();
    return SERVICE_CATALOG.filter((service) => favoriteIds.includes(service.id));
  }

  isFavorite(serviceId: number): boolean {
    return this.getFavoriteIds().includes(serviceId);
  }

  toggleFavorite(serviceId: number): boolean {
    const favoriteIds = this.getFavoriteIds();
    const index = favoriteIds.indexOf(serviceId);

    if (index >= 0) {
      favoriteIds.splice(index, 1);
      this.write(this.favoriteKey, favoriteIds);
      return false;
    }

    favoriteIds.push(serviceId);
    this.write(this.favoriteKey, favoriteIds);
    return true;
  }

  removeFavorite(serviceId: number): void {
    const favoriteIds = this.getFavoriteIds().filter((id) => id !== serviceId);
    this.write(this.favoriteKey, favoriteIds);
  }

  getBookings(): BookingRecord[] {
    return this.read<BookingRecord[]>(this.bookingKey, []);
  }

  bookService(service: ServiceItem, draft: BookingDraft): BookingRecord {
    const booking: BookingRecord = {
      id: Date.now(),
      serviceId: service.id,
      serviceName: service.name,
      customer: draft.customer,
      phone: draft.phone,
      email: draft.email,
      date: draft.date,
      time: draft.time,
      address: draft.address,
      details: draft.details,
      status: 'Confirmado',
      createdAt: new Date().toISOString()
    };

    const bookings = this.getBookings();
    bookings.unshift(booking);
    this.write(this.bookingKey, bookings);

    return booking;
  }

  removeBooking(bookingId: number): void {
    const bookings = this.getBookings().filter((booking) => booking.id !== bookingId);
    this.write(this.bookingKey, bookings);
  }

  getContacts(): ContactRecord[] {
    return this.read<ContactRecord[]>(this.contactKey, []);
  }

  saveContactMessage(record: Omit<ContactRecord, 'id' | 'createdAt'>): ContactRecord {
    const contactMessage: ContactRecord = {
      ...record,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };

    const messages = this.getContacts();
    messages.unshift(contactMessage);
    this.write(this.contactKey, messages);

    return contactMessage;
  }

  private read<T>(key: string, fallback: T): T {
    if (typeof window === 'undefined') {
      return fallback;
    }

    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }

    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }

  private write<T>(key: string, value: T): void {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(key, JSON.stringify(value));
  }
}
