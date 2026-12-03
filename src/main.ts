// bootstrapApplication inicia Angular utilizando un componente standalone como raíz.
import { bootstrapApplication } from '@angular/platform-browser';
// registerLocaleData y localeEs permiten presentar los precios con el formato de España.
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
// LOCALE_ID indica a Angular qué idioma debe utilizar al dar formato a los datos.
import { LOCALE_ID } from '@angular/core';
// Importamos el componente que organiza toda la tienda.
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { rutas } from './app/app.routes';
import { AppComponent } from './app/app';

// Registramos el formato español antes de dibujar cualquier precio.
registerLocaleData(localeEs);
// Angular 21 actualiza la pantalla tras sus eventos sin necesitar Zone.js ni signals en este proyecto.
bootstrapApplication(AppComponent, {
  providers: [
    { provide: LOCALE_ID, useValue: 'es' },
    provideRouter(rutas, withInMemoryScrolling({
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled'
    }))
  ]
})
  .catch(error => console.error('No se ha podido iniciar GameZone.', error));
