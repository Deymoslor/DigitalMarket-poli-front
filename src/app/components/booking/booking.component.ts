import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookingDraft, ServiceItem } from '../../models';
import { DigitalMarketService } from '../../services/digital-market.service';

@Component({
  standalone: true,
  selector: 'app-booking',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section *ngIf="service; else notFound" class="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <article class="overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-black/5">
        <img [src]="service!.image" [alt]="service!.name" class="h-72 w-full object-cover" />
        <div class="p-6 sm:p-8">
          <p class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">{{ service!.category }}</p>
          <h1 class="mt-3 text-4xl font-black tracking-tight text-slate-900">{{ service!.name }}</h1>
          <p class="mt-4 leading-7 text-slate-600">{{ service!.description }}</p>

          <div class="mt-8 grid gap-4 md:grid-cols-3">
            <div class="rounded-2xl bg-slate-50 p-4">
              <p class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Precio base</p>
              <p class="mt-2 text-2xl font-black text-[#8b5000]">{{ service!.price | number:'1.0-0' }} COP</p>
            </div>
            <div class="rounded-2xl bg-slate-50 p-4">
              <p class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Estado</p>
              <p class="mt-2 text-lg font-bold text-slate-900">Disponible</p>
            </div>
            <div class="rounded-2xl bg-slate-50 p-4">
              <p class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Favorito</p>
              <button
                type="button"
                (click)="toggleFavorite()"
                [class]="isFavorite
                  ? 'mt-2 rounded-full border border-red-200 bg-red-50 px-3 py-2 font-bold text-red-600 transition'
                  : 'mt-2 rounded-full border border-slate-200 px-3 py-2 font-bold text-slate-500 transition hover:border-[#8b5000] hover:text-[#8b5000]'"
              >
                {{ isFavorite ? 'Quitar favorito' : 'Guardar favorito' }}
              </button>
            </div>
          </div>
        </div>
      </article>

      <section class="rounded-[2rem] bg-white p-6 shadow-xl shadow-black/5 sm:p-8">
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Agendado</p>
        <h2 class="mt-3 text-3xl font-black tracking-tight text-slate-900">Reserva tu servicio</h2>
        <p class="mt-3 leading-7 text-slate-600">
          Completa el formulario y el servicio quedarÃ¡ almacenado localmente. Luego lo verÃ¡s en "Mis servicios".
        </p>

        <form (ngSubmit)="submit()" #bookingForm="ngForm" class="mt-6 space-y-4">
          <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Nombre completo
            <input
              [(ngModel)]="draft.customer"
              name="customer"
              required
              minlength="3"
              class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[#8b5000]"
              placeholder="Ej. Juan PÃ©rez"
            />
          </label>

          <div class="grid gap-4 md:grid-cols-2">
            <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              TelÃ©fono
              <input
                [(ngModel)]="draft.phone"
                name="phone"
                required
                class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[#8b5000]"
                placeholder="300 123 4567"
              />
            </label>
            <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Correo
              <input
                [(ngModel)]="draft.email"
                name="email"
                type="email"
                required
                class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[#8b5000]"
                placeholder="usuario@correo.com"
              />
            </label>
          </div>

          <div class="grid gap-4 md:grid-cols-2">
            <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Fecha
              <input
                [(ngModel)]="draft.date"
                name="date"
                type="date"
                required
                class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[#8b5000]"
              />
            </label>
            <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Hora
              <select
                [(ngModel)]="draft.time"
                name="time"
                required
                class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[#8b5000]"
              >
                <option value="">Selecciona una hora</option>
                <option value="MaÃ±ana (8am - 12pm)">MaÃ±ana (8am - 12pm)</option>
                <option value="Tarde (1pm - 5pm)">Tarde (1pm - 5pm)</option>
                <option value="Noche (6pm - 8pm)">Noche (6pm - 8pm)</option>
              </select>
            </label>
          </div>

          <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            DirecciÃ³n
            <input
              [(ngModel)]="draft.address"
              name="address"
              required
              class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[#8b5000]"
              placeholder="Calle 123 #45-67"
            />
          </label>

          <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Detalles
            <textarea
              [(ngModel)]="draft.details"
              name="details"
              rows="4"
              required
              class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[#8b5000]"
              placeholder="CuÃ©ntanos mÃ¡s sobre el servicio..."
            ></textarea>
          </label>

          <div class="flex flex-wrap items-center gap-4 pt-2">
            <button type="submit" class="rounded-2xl bg-[#ff9800] px-6 py-4 font-bold text-[#2c1600] transition hover:scale-[1.02]">
              Confirmar reserva
            </button>
            <a routerLink="/servicios" class="font-semibold text-slate-600 transition hover:text-slate-900">
              Volver al catÃ¡logo
            </a>
          </div>

          <p *ngIf="errorMessage" class="font-semibold text-red-600">{{ errorMessage }}</p>
        </form>
      </section>
    </section>

    <div
      *ngIf="toastMessage"
      class="fixed bottom-6 left-1/2 z-50 w-[min(92vw,42rem)] -translate-x-1/2 rounded-2xl border px-4 py-3 text-sm font-medium shadow-2xl backdrop-blur"
      [class.border-emerald-200]="toastTone === 'success'"
      [class.bg-emerald-50]="toastTone === 'success'"
      [class.text-emerald-800]="toastTone === 'success'"
      [class.border-red-200]="toastTone === 'danger'"
      [class.bg-red-50]="toastTone === 'danger'"
      [class.text-red-800]="toastTone === 'danger'"
      role="status"
      aria-live="polite"
    >
      {{ toastMessage }}
    </div>

    <ng-template #notFound>
      <div class="rounded-[2rem] bg-white/85 p-10 text-center shadow-xl shadow-black/5">
        <span class="material-symbols-outlined text-6xl text-[#8b5000]">search_off</span>
        <h1 class="mt-4 text-2xl font-black tracking-tight text-slate-900">Servicio no encontrado</h1>
        <p class="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
          El servicio solicitado no existe en el catÃ¡logo.
        </p>
        <a routerLink="/servicios" class="mt-6 inline-flex rounded-2xl bg-[#ff9800] px-6 py-4 font-bold text-[#2c1600]">
          Ver servicios
        </a>
      </div>
    </ng-template>
  `
})
export class BookingComponent implements OnInit {
  service: ServiceItem | undefined;
  isFavorite = false;
  errorMessage = '';
  toastMessage = '';
  toastTone: 'success' | 'danger' | '' = '';
  private toastTimer: ReturnType<typeof setTimeout> | undefined;

  draft: BookingDraft = {
    customer: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    address: '',
    details: ''
  };

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly market: DigitalMarketService
  ) {}

  ngOnInit(): void {
    this.loadService();
  }

  submit(): void {
    this.errorMessage = '';

    if (!this.service) {
      this.errorMessage = 'No se pudo identificar el servicio.';
      return;
    }

    const { customer, phone, email, date, time, address, details } = this.draft;
    if (
      !customer.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !date.trim() ||
      !time.trim() ||
      !address.trim() ||
      !details.trim()
    ) {
      this.errorMessage = 'Completa todos los campos para guardar la reserva.';
      return;
    }

    this.market.bookService(this.service, this.draft);
    void this.router.navigate(['/mis-servicios']);
  }

  toggleFavorite(): void {
    if (!this.service) {
      return;
    }

    const added = this.market.toggleFavorite(this.service.id);
    this.isFavorite = this.market.isFavorite(this.service.id);
    this.showToast(
      added
        ? `${this.service.name} was added to favorites and will appear in Favorites.`
        : `${this.service.name} was removed from favorites.`,
      added ? 'success' : 'danger'
    );
  }

  private loadService(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service = Number.isFinite(id) ? this.market.getServiceById(id) : undefined;
    this.isFavorite = this.service ? this.market.isFavorite(this.service.id) : false;
  }

  private showToast(message: string, tone: 'success' | 'danger'): void {
    this.toastMessage = message;
    this.toastTone = tone;

    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    this.toastTimer = setTimeout(() => {
      this.toastMessage = '';
      this.toastTone = '';
      this.toastTimer = undefined;
    }, 2500);
  }
}
