import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="min-h-screen bg-transparent">
      <header class="sticky top-0 z-50 border-b border-black/5 bg-[#1A2A3A]/95 text-white shadow-lg backdrop-blur">
        <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a routerLink="/" class="text-2xl font-black tracking-tight">
            DigitalMarket
          </a>

          <nav class="hidden items-center gap-6 md:flex">
            <a
              *ngFor="let item of navItems"
              [routerLink]="item.path"
              routerLinkActive="text-white"
              [routerLinkActiveOptions]="{ exact: item.exact }"
              class="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {{ item.label }}
            </a>
          </nav>

          <a
            routerLink="/servicios"
            class="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20 md:hidden"
          >
            Servicios
          </a>
        </div>
      </header>

      <main class="page-shell mx-auto w-full max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <router-outlet></router-outlet>
      </main>

      <footer class="border-t border-black/5 bg-white/70 px-4 py-8 backdrop-blur sm:px-6 lg:px-8">
        <div class="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
          <p>© {{ currentYear }} DigitalMarket. Soluciones para el hogar.</p>
          <div class="flex gap-4">
            <a routerLink="/contacto" class="transition hover:text-slate-900">Contacto</a>
            <a routerLink="/mis-servicios" class="transition hover:text-slate-900">Mis servicios</a>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class AppComponent {
  currentYear = new Date().getFullYear();

  navItems = [
    { label: 'Inicio', path: '/', exact: true },
    { label: 'Servicios', path: '/servicios', exact: false },
    { label: 'Favoritos', path: '/favoritos', exact: false },
    { label: 'Mis servicios', path: '/mis-servicios', exact: false },
    { label: 'Contacto', path: '/contacto', exact: false }
  ];
}
