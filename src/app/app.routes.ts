import { Routes } from '@angular/router';
import { BookingComponent } from './components/booking/booking.component';
import { ContactComponent } from './components/contact/contact.component';
import { FavoritesComponent } from './components/favorites/favorites.component';
import { HomeComponent } from './components/home/home.component';
import { MyServicesComponent } from './components/my-services/my-services.component';
import { ServicesComponent } from './components/services/services.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'DigitalMarket | Inicio' },
  { path: 'servicios', component: ServicesComponent, title: 'DigitalMarket | Servicios' },
  { path: 'favoritos', component: FavoritesComponent, title: 'DigitalMarket | Favoritos' },
  { path: 'mis-servicios', component: MyServicesComponent, title: 'DigitalMarket | Mis servicios' },
  { path: 'contacto', component: ContactComponent, title: 'DigitalMarket | Contacto' },
  { path: 'servicio/:id', component: BookingComponent, title: 'DigitalMarket | Reserva' },
  { path: 'montaje-muebles', redirectTo: 'servicio/3', pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];
