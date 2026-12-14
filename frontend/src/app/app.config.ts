import { ApplicationConfig, importProvidersFrom, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { NoPreloading, provideRouter, withInMemoryScrolling, withPreloading } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withNoIncrementalHydration } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { CustomTranslateLoader } from '../../public/assets/i18n/custom-translate-loader';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { appHttpInterceptor } from './app.http.interceptor';
import { authInterceptorFn } from './app.auth.interceptor';
import { ThemeHandlerService } from './shared/services/theme-handler.service';
import { LanguageHandlerService } from './shared/services/language-handler.service';
import { DeviceService } from './shared/services/device.service';

export function createTranslateLoader() {
  return new CustomTranslateLoader();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    importProvidersFrom(TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: createTranslateLoader,
      },
    })),
    provideAppInitializer(async () => {
      const language = inject(LanguageHandlerService);
      const theme = inject(ThemeHandlerService);
      const device = inject(DeviceService);
      theme.initTheme();
      device.setDeviceOption();
      await language.initLanguage();
    }),
    provideRouter(
      routes,
      withPreloading(NoPreloading),
      withInMemoryScrolling({scrollPositionRestoration: "top"})
    ),
    provideClientHydration(withNoIncrementalHydration()),
    provideHttpClient(
      withInterceptors([
        appHttpInterceptor,
        authInterceptorFn
      ]),
      
    ),
  ]
};
