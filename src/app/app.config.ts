import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { ErrorInterceptor } from './infrastructure/ interceptors/error.interceptor';
import { WeatherApiInterceptor } from './infrastructure/ interceptors/api-key.interceptor';
import { WeatherHistoryRepository, WeatherRepository } from './domain/interfaces/weather.repository';
import { OpenWeatherRepository } from './infrastructure/repositories/open-weather.repository';
import { HistoryWeatherRepository } from './infrastructure/repositories/weather-history.repository';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes),
    provideHttpClient(
      withInterceptorsFromDi()
    ),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: WeatherApiInterceptor,
      multi: true
    },

    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true
    },
    {
      provide: WeatherRepository, useClass: OpenWeatherRepository
    },
    {
      provide: WeatherHistoryRepository, useClass: HistoryWeatherRepository
    }

  ]
};
