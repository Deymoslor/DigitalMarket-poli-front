import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DigitalMarketService } from '../../services/digital-market.service';
import { ServiceItem } from '../../models';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  template: `
    <section class="overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1A2A3A] via-slate-900 to-[#8b5000] px-6 py-14 text-white shadow-2xl sm:px-10">
      <div class="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <span class="inline-flex rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em]">
            Servicios profesionales
          </span>
          <h1 class="mt-6 max-w-2xl text-4xl font-black tracking-tight sm:text-6xl">
            DigitalMarket conecta tu hogar con expertos reales.
          </h1>
          <div class="mt-8 flex flex-wrap gap-4">
            <a routerLink="/servicios" class="rounded-2xl bg-white px-6 py-4 font-bold text-slate-900 transition hover:scale-[1.02]">
              Ver servicios
            </a>
            <a routerLink="/contacto" class="rounded-2xl border border-white/20 px-6 py-4 font-semibold text-white transition hover:bg-white/10">
              Contactar
            </a>
          </div>
        </div>

        <div class="grid gap-4">
          <div class="grid grid-cols-2 gap-4">
            <div class="rounded-[1.75rem] bg-white/10 p-5 backdrop-blur">
              <span class="material-symbols-outlined text-3xl">verified</span>
              <p class="mt-4 text-sm font-semibold uppercase tracking-wider text-white/70">Experiencia</p>
              <p class="mt-2 text-lg font-bold">Técnicos con respaldo local</p>
            </div>
            <div class="rounded-[1.75rem] bg-white/10 p-5 backdrop-blur">
              <span class="material-symbols-outlined text-3xl">home_repair_service</span>
              <p class="mt-4 text-sm font-semibold uppercase tracking-wider text-white/70">A domicilio</p>
              <p class="mt-2 text-lg font-bold">Atención en tu dirección</p>
            </div>
          </div>
          <div class="rounded-[2rem] bg-white p-6 text-slate-900 shadow-2xl shadow-black/20">
            <p class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Servicios destacados</p>
            <div class="mt-4 grid gap-3 sm:grid-cols-3">
              <article
                *ngFor="let service of featuredServices"
                class="rounded-2xl border border-slate-200 p-4 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img [src]="service.image" [alt]="service.name" class="h-28 w-full rounded-xl object-cover" />
                <div class="mt-3 flex items-center justify-between text-xs text-slate-500">
                  <span>{{ service.category }}</span>
                  <span>{{ service.highlight || 'Nuevo' }}</span>
                </div>
                <h2 class="mt-2 text-sm font-bold leading-5">{{ service.name }}</h2>
                <p class="mt-2 text-sm font-extrabold text-[#8b5000]">{{ service.price | number:'1.0-0' }} COP</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-10 grid gap-6 lg:grid-cols-3">
      <article
        *ngFor="let benefit of benefits"
        class="glass-card rounded-[2rem] border border-white/60 p-6 shadow-xl shadow-black/5"
      >
        <div class="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff9800]/15 text-[#8b5000]">
          <span class="material-symbols-outlined text-3xl">{{ benefit.icon }}</span>
        </div>
        <h3 class="text-xl font-black tracking-tight">{{ benefit.title }}</h3>
        <p class="mt-3 leading-7 text-slate-600">{{ benefit.text }}</p>
      </article>
    </section>

    <section class="mt-10 grid gap-6 rounded-[2rem] bg-white/80 p-6 shadow-xl shadow-black/5 lg:grid-cols-[1.3fr_0.7fr]">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Cómo funciona</p>
        <h2 class="mt-3 text-3xl font-black tracking-tight text-slate-900">Reserva, guarda favoritos y administra tus servicios desde el navegador.</h2>
        <p class="mt-4 max-w-2xl leading-7 text-slate-600">
          Sin importar en que momento lo hagas, reseva y cumpliremos!!!.
        </p>
      </div>
      <div class="rounded-[1.75rem] bg-[#1A2A3A] p-6 text-white">
        <p class="text-sm uppercase tracking-[0.3em] text-white/60">Acciones rápidas</p>
        <div class="mt-6 flex flex-col gap-3">
          <a routerLink="/servicios" class="rounded-2xl bg-white px-5 py-4 font-bold text-slate-900">Explorar catálogo</a>
          <a routerLink="/servicio/3" class="rounded-2xl border border-white/20 px-5 py-4 font-semibold">Agendar montaje</a>
          <a routerLink="/mis-servicios" class="rounded-2xl border border-white/20 px-5 py-4 font-semibold">Ver mis reservas</a>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent {
  featuredServices: ServiceItem[] = [];

  readonly benefits = [
    {
      icon: 'home_repair_service',
      title: 'Servicio a domicilio',
      text: 'Atendemos reparaciones e instalaciones en la dirección del cliente, sin traslados innecesarios.'
    },
    {
      icon: 'verified',
      title: 'Proceso claro',
      text: 'Cada reserva queda guardada en el navegador para consultar, cancelar o repetir el servicio.'
    },
    {
      icon: 'engineering',
      title: 'Experiencia',
      text: 'La interfaz usa componentes, eventos y bindings de Angular para mantener el flujo simple y usable.'
    }
  ];

  constructor(private readonly market: DigitalMarketService) {
    this.featuredServices = this.market.getFeaturedServices();
  }
}
