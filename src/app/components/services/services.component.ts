import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ServiceItem } from '../../models';
import { DigitalMarketService } from '../../services/digital-market.service';

@Component({
  standalone: true,
  selector: 'app-services',
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="rounded-[2rem] bg-white/85 p-6 shadow-xl shadow-black/5 sm:p-8">
      <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">CatÃ¡logo</p>
          <h1 class="mt-3 text-4xl font-black tracking-tight text-slate-900">Servicios disponibles</h1>
          <p class="mt-3 max-w-2xl leading-7 text-slate-600">
            Filtra el catÃ¡logo, marca favoritos y abre la ficha de agendado sin depender de un servidor.
          </p>
        </div>
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Buscar
            <input
              [(ngModel)]="searchTerm"
              type="text"
              placeholder="Busca por nombre o categorÃ­a"
              class="rounded-2xl border border-slate-200 px-4 py-3 font-normal outline-none ring-0 focus:border-[#8b5000]"
            />
          </label>
          <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            CategorÃ­a
            <select
              [(ngModel)]="selectedCategory"
              class="rounded-2xl border border-slate-200 px-4 py-3 font-normal outline-none ring-0 focus:border-[#8b5000]"
            >
              <option *ngFor="let category of categories" [value]="category">{{ category }}</option>
            </select>
          </label>
        </div>
      </div>
    </section>

    <section class="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      <article
        *ngFor="let service of filteredServices"
        class="group overflow-hidden rounded-[2rem] bg-white shadow-lg shadow-black/5 transition hover:-translate-y-1"
      >
        <div class="relative h-56 overflow-hidden">
          <img [src]="service.image" [alt]="service.name" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <span class="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1A2A3A]">
            {{ service.category }}
          </span>
        </div>
        <div class="flex h-full flex-col p-6">
          <div class="mb-4 flex items-start justify-between gap-4">
            <h2 class="text-xl font-black tracking-tight text-slate-900">{{ service.name }}</h2>
            <button
              type="button"
              (click)="toggleFavorite(service)"
              [class]="isFavorite(service.id)
                ? 'rounded-full border border-red-200 bg-red-50 p-3 text-red-600 transition'
                : 'rounded-full border border-slate-200 p-3 text-slate-500 transition hover:border-[#8b5000] hover:text-[#8b5000]'"
              [attr.aria-label]="isFavorite(service.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'"
            >
              <span class="material-symbols-outlined text-xl">
                {{ isFavorite(service.id) ? 'favorite' : 'favorite_border' }}
              </span>
            </button>
          </div>
          <p class="leading-7 text-slate-600">{{ service.description }}</p>
          <div class="mt-6 flex items-center justify-between">
            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Desde</p>
              <p class="text-2xl font-black text-[#8b5000]">{{ service.price | number:'1.0-0' }} COP</p>
            </div>
            <a
              [routerLink]="['/servicio', service.id]"
              class="rounded-2xl bg-[#ff9800] px-5 py-3 font-bold text-[#2c1600] transition hover:scale-[1.02]"
            >
              Agendar
            </a>
          </div>
        </div>
      </article>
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
  `
})
export class ServicesComponent {
  searchTerm = '';
  selectedCategory = 'Todos';
  categories: string[] = [];
  services: ServiceItem[] = [];
  toastMessage = '';
  toastTone: 'success' | 'danger' | '' = '';
  private toastTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(private readonly market: DigitalMarketService) {
    this.categories = this.market.getCategories();
    this.services = this.market.getServices();
  }

  get filteredServices(): ServiceItem[] {
    const search = this.searchTerm.trim().toLowerCase();

    return this.services.filter((service) => {
      const matchesCategory = this.selectedCategory === 'Todos' || service.category === this.selectedCategory;
      const matchesSearch =
        !search ||
        service.name.toLowerCase().includes(search) ||
        service.description.toLowerCase().includes(search) ||
        service.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }

  isFavorite(serviceId: number): boolean {
    return this.market.isFavorite(serviceId);
  }

  toggleFavorite(service: ServiceItem): void {
    const added = this.market.toggleFavorite(service.id);
    this.showToast(
      added
        ? `${service.name} was added to favorites and will appear in Favorites.`
        : `${service.name} was removed from favorites.`,
      added ? 'success' : 'danger'
    );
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
