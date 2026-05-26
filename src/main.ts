import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { LOCALE_ID } from '@angular/core';
import { provideNativeDateAdapter } from '@angular/material/core';

/*
bootstrapApplication(App, {
  providers: [
  provideNativeDateAdapter(),
  { provide: LOCALE_ID, useValue: 'es-ES' }
  ]
});
*/

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
registerLocaleData(localeEs);
