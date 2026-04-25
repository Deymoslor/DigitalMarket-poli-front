import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DigitalMarketService } from '../../services/digital-market.service';
import { ServiceItem } from '../../models';

@Component({
  standalone: true,
  selector: 'app-favorites',
  imports: [CommonModule, RouterLink],
  template: `
    <section class="rounded-[2rem] bg-[#1A2A3A] px-6 py-14 text-white shadow-2xl sm:px-10">
      <p class="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Favoritos</p>
      <h1 class="mt-3 text-4xl font-black tracking-tight">Servicios guardados</h1>
      <p class="mt-4 max-w-2xl text-white/75">
        Puedes marcar servicios como favoritos desde el catálogo. El estado se mantiene en el navegador.
      </p>
    </section>

    <section class="mt-8">
      <div *ngIf="favoriteServices.length; else emptyState" class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <article *ngFor="let service of favoriteServices" class="overflow-hidden rounded-[2rem] bg-white shadow-lg shadow-black/5">
          <img [src]="service.image" [alt]="service.name" class="h-52 w-full object-cover" />
          <div class="p-6">
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">{{ service.category }}</p>
                <h2 class="mt-2 text-xl font-black tracking-tight text-slate-900">{{ service.name }}</h2>
              </div>
              <button
                type="button"
                (click)="remove(service.id)"
                class="rounded-full border border-slate-200 p-3 text-slate-600 transition hover:border-red-200 hover:text-red-600"
                aria-label="Quitar de favoritos"
              >
                <span class="material-symbols-outlined text-xl">delete</span>
              </button>
            </div>
            <p class="mt-4 leading-7 text-slate-600">{{ service.description }}</p>
            <div class="mt-6 flex items-center justify-between">
              <p class="text-2xl font-black text-[#8b5000]">{{ service.price | number:'1.0-0' }} COP</p>
              <a [routerLink]="['/servicio', service.id]" class="rounded-2xl bg-[#ff9800] px-5 py-3 font-bold text-[#2c1600]">
                Agendar
              </a>
            </div>
          </div>
        </article>
      </div>

      <ng-template #emptyState>
        <div class="mt-8 rounded-[2rem] bg-white/85 p-10 text-center shadow-xl shadow-black/5">
          <span class="material-symbols-outlined text-6xl text-[#8b5000]">favorite</span>
          <h2 class="mt-4 text-2xl font-black tracking-tight text-slate-900">No tienes favoritos aún</h2>
          <p class="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
            Abre el catálogo y usa el botón de favorito para guardar servicios de interés.
          </p>
          <a routerLink="/servicios" class="mt-6 inline-flex rounded-2xl bg-[#ff9800] px-6 py-4 font-bold text-[#2c1600]">
            Ir al catálogo
          </a>
        </div>
      </ng-template>
    </section>
  `
})
export class FavoritesComponent {
  favoriteServices: ServiceItem[] = [];

  constructor(private readonly market: DigitalMarketService) {
    this.favoriteServices = this.market.getFavoriteServices();
  }

  remove(serviceId: number): void {
    this.market.removeFavorite(serviceId);
    this.favoriteServices = this.market.getFavoriteServices();
  }
}
