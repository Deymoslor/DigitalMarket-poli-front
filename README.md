# DigitalMarket

Aplicación Angular básica para gestionar servicios del hogar sin backend.

## Qué incluye

- Componentes reutilizables con Angular.
- Bindings de datos, eventos y formularios con `ngModel`.
- Navegación con Angular Router.
- Persistencia local con `localStorage` para:
  - Favoritos.
  - Servicios agendados.
  - Mensajes de contacto.
- Interfaz responsive con Tailwind cargado por CDN y tipografías de Google Fonts.

## Rutas

- `/` Inicio
- `/servicios` Catálogo de servicios
- `/favoritos` Servicios guardados
- `/mis-servicios` Reservas guardadas
- `/contacto` Formulario de contacto
- `/servicio/:id` Reserva de un servicio concreto
- `/montaje-muebles` Alias de `/servicio/3`

## Requisitos

- Node.js 20.19, 22.12 o 24.0, o una versión superior compatible con Angular 21.
- npm

## Instalación

```bash
npm install
```

## Ejecutar en desarrollo

```bash
npm start
```

Luego abre `http://localhost:4200`.

## Compilar para producción

```bash
npm run build
```

El resultado se genera en `dist/digital-market/`.

## Arquitectura

- `src/main.ts`: arranque de la app.
- `src/app/app.component.ts`: layout general y navegación.
- `src/app/app.routes.ts`: rutas.
- `src/app/services/digital-market.service.ts`: lógica de negocio y persistencia local.
- `src/app/data/services.data.ts`: catálogo de servicios.
- `src/app/components/*`: vistas por página.

## Persistencia local

La aplicación no usa backend. En su lugar guarda información en el navegador con estas claves:

- `digitalMarketFavorites`
- `digitalMarketBookings`
- `digitalMarketContacts`

Si limpias el almacenamiento del navegador, se borra la información guardada.

## Estructura

```text
DigitalMarket-main/
  angular.json
  package.json
  src/
    app/
    data/
    main.ts
    index.html
    styles.css
```
