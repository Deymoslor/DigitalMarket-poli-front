import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DigitalMarketService } from '../../services/digital-market.service';

@Component({
  standalone: true,
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  template: `
    <section class="rounded-[2rem] bg-[#1A2A3A] px-6 py-14 text-white shadow-2xl sm:px-10">
      <p class="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">Contacto</p>
      <h1 class="mt-3 text-4xl font-black tracking-tight">Hablemos</h1>
      <p class="mt-4 max-w-2xl text-white/75">
        El formulario valida en el navegador y guarda el mensaje de contacto.
      </p>
    </section>

    <section class="mt-8 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
      <form (ngSubmit)="submit()" #contactForm="ngForm" class="rounded-[2rem] bg-white p-6 shadow-xl shadow-black/5 sm:p-8">
        <div class="grid gap-4 md:grid-cols-2">
          <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Nombre
            <input
              [(ngModel)]="model.name"
              name="name"
              required
              minlength="3"
              class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[#8b5000]"
              placeholder="Tu nombre completo"
            />
          </label>
          <label class="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Correo
            <input
              [(ngModel)]="model.email"
              name="email"
              type="email"
              required
              class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[#8b5000]"
              placeholder="correo@ejemplo.com"
            />
          </label>
        </div>

        <label class="mt-4 flex flex-col gap-2 text-sm font-semibold text-slate-700">
          Asunto
          <input
            [(ngModel)]="model.subject"
            name="subject"
            required
            class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[#8b5000]"
            placeholder="¿En qué podemos ayudarte?"
          />
        </label>

        <label class="mt-4 flex flex-col gap-2 text-sm font-semibold text-slate-700">
          Mensaje
          <textarea
            [(ngModel)]="model.message"
            name="message"
            required
            minlength="10"
            rows="6"
            class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[#8b5000]"
            placeholder="Cuéntanos más detalles..."
          ></textarea>
        </label>

        <div class="mt-6 flex flex-wrap items-center gap-4">
          <button type="submit" class="rounded-2xl bg-[#ff9800] px-6 py-4 font-bold text-[#2c1600] transition hover:scale-[1.02]">
            Enviar mensaje
          </button>
          <p *ngIf="successMessage" class="font-semibold text-emerald-600">{{ successMessage }}</p>
          <p *ngIf="errorMessage" class="font-semibold text-red-600">{{ errorMessage }}</p>
        </div>
      </form>

      <aside class="space-y-6">
        <div class="rounded-[2rem] bg-white p-6 shadow-xl shadow-black/5">
          <h2 class="text-xl font-black tracking-tight text-slate-900">Información de contacto</h2>
          <div class="mt-6 space-y-4 text-slate-600">
            <p><strong>Teléfono:</strong> +57 300 123 4567</p>
            <p><strong>Email:</strong> info@digitalmarket.com</p>
            <p><strong>Dirección:</strong> Av 12 # 13-12 Bogotá</p>
          </div>
        </div>

        <div class="rounded-[2rem] bg-[#1A2A3A] p-6 text-white">
          <h2 class="text-xl font-black tracking-tight">Horario</h2>
          <div class="mt-4 space-y-3 text-white/80">
            <p><strong>Lunes a viernes:</strong> 8:00 AM - 6:00 PM</p>
            <p><strong>Sábados:</strong> 9:00 AM - 2:00 PM</p>
            <p><strong>Domingos:</strong> Cerrado</p>
          </div>
        </div>
      </aside>
    </section>
  `
})
export class ContactComponent {
  model = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  successMessage = '';
  errorMessage = '';

  constructor(private readonly market: DigitalMarketService) {}

  submit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    const name = this.model.name.trim();
    const email = this.model.email.trim();
    const subject = this.model.subject.trim();
    const message = this.model.message.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {
      this.errorMessage = 'El nombre debe tener al menos 3 caracteres.';
      return;
    }

    if (!emailRegex.test(email)) {
      this.errorMessage = 'Ingresa un correo electrónico válido.';
      return;
    }

    if (subject.length < 3) {
      this.errorMessage = 'El asunto es obligatorio.';
      return;
    }

    if (message.length < 10) {
      this.errorMessage = 'El mensaje debe tener al menos 10 caracteres.';
      return;
    }

    this.market.saveContactMessage({
      name,
      email,
      subject,
      message
    });

    this.successMessage = 'Mensaje guardado correctamente. Te responderemos pronto.';
    this.model = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}
