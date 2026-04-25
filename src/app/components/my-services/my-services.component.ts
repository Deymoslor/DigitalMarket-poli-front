import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DigitalMarketService } from '../../services/digital-market.service';
import { BookingRecord } from '../../models';

@Component({
  standalone: true,
  selector: 'app-my-services',
  imports: [CommonModule, RouterLink],
  template: `
    <section class="rounded-[2rem] bg-white/85 p-6 shadow-xl shadow-black/5 sm:p-8">
      <p class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Reservas</p>
      <h1 class="mt-3 text-4xl font-black tracking-tight text-slate-900">Mis servicios</h1>
      <p class="mt-3 max-w-2xl leading-7 text-slate-600">
        Aquí se muestran las reservas guardadas localmente. Puedes eliminarlas desde el navegador.
      </p>
    </section>

    <section class="mt-8">
      <div *ngIf="bookings.length; else emptyState" class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <article *ngFor="let booking of bookings" class="rounded-[2rem] bg-white p-6 shadow-lg shadow-black/5">
          <div class="mb-5 flex items-start justify-between gap-4">
            <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff9800]/15 text-[#8b5000]">
              <span class="material-symbols-outlined text-3xl">handyman</span>
            </div>
            <span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
              {{ booking.status }}
            </span>
          </div>

          <h2 class="text-xl font-black tracking-tight text-slate-900">{{ booking.serviceName }}</h2>
          <p class="mt-4 text-sm text-slate-600"><strong>Cliente:</strong> {{ booking.customer }}</p>
          <p class="mt-2 text-sm text-slate-600"><strong>Teléfono:</strong> {{ booking.phone }}</p>
          <p class="mt-2 text-sm text-slate-600"><strong>Correo:</strong> {{ booking.email }}</p>
          <p class="mt-2 text-sm text-slate-600"><strong>Fecha:</strong> {{ booking.date }}</p>
          <p class="mt-2 text-sm text-slate-600"><strong>Hora:</strong> {{ booking.time }}</p>
          <p class="mt-2 text-sm text-slate-600"><strong>Dirección:</strong> {{ booking.address }}</p>
          <p class="mt-4 text-sm leading-7 text-slate-600">{{ booking.details }}</p>

          <div class="mt-6 flex gap-3">
            <button
              type="button"
              (click)="cancel(booking.id)"
              class="flex-1 rounded-2xl border border-red-200 px-4 py-3 font-bold text-red-600 transition hover:bg-red-50"
            >
              Cancelar
            </button>
            <a [routerLink]="['/servicio', booking.serviceId]" class="rounded-2xl bg-[#ff9800] px-4 py-3 font-bold text-[#2c1600]">
              Repetir
            </a>
          </div>
        </article>
      </div>

      <ng-template #emptyState>
        <div class="mt-8 rounded-[2rem] bg-white/85 p-10 text-center shadow-xl shadow-black/5">
          <span class="material-symbols-outlined text-6xl text-[#8b5000]">event_busy</span>
          <h2 class="mt-4 text-2xl font-black tracking-tight text-slate-900">No tienes servicios agendados</h2>
          <p class="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
            Agenda un servicio desde el catálogo para que aparezca aquí.
          </p>
          <a routerLink="/servicios" class="mt-6 inline-flex rounded-2xl bg-[#ff9800] px-6 py-4 font-bold text-[#2c1600]">
            Ver servicios
          </a>
        </div>
      </ng-template>
    </section>
  `
})
export class MyServicesComponent {
  bookings: BookingRecord[] = [];

  constructor(private readonly market: DigitalMarketService) {
    this.bookings = this.market.getBookings();
  }

  cancel(bookingId: number): void {
    this.market.removeBooking(bookingId);
    this.bookings = this.market.getBookings();
  }
}
