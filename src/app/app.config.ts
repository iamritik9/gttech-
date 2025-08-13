import { provideRouter, RouterModule } from '@angular/router';
import { AppRoutes } from './app.routes';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';

export const AppConfig = {
  providers: [
    provideRouter(AppRoutes), // Routes provider
    importProvidersFrom(
      HttpClientModule,
      RouterModule // ✅ Required for routerLink, routerLinkActive, routerLinkActiveOptions
    ),
    // Add other global providers if needed
  ]
};
