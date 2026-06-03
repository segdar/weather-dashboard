import { Injectable, signal } from "@angular/core";
import { Weather } from "../../domain/entities/weather";
import { catchError, filter, finalize, map, Observable, of, Subscription, switchMap, tap, throwError, timer } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { HistoryGetWeatherUseCase, HistorySaveWeatherUseCase } from "../../application/uses-cases/history-weather.usescase";
import { SearchWeatherUseCase } from "../../application/uses-cases/search-weather.usecase";

@Injectable({
  providedIn: 'root'
})
export class WeatherStoreService {

  currentCity = signal<Weather | null>(null);
  searchHistory = signal<string[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  temperatureUnit = signal<'C' | 'F'>('C');
  private pollingSub: Subscription | null = null;
  constructor(private searchusecase: SearchWeatherUseCase, private savehistory: HistorySaveWeatherUseCase, private gethistory: HistoryGetWeatherUseCase) {

  }

  searchCity(cityName: string, isSilent = false): Observable<Weather> {

    if (!isSilent) {
      this.loading.set(true);
      this.error.set(null);
    }

    return this.searchusecase.execute(cityName).pipe(

      switchMap(data => {

        this.currentCity.set(data);
        this.error.set(null);
        this.resetPolling(data.city);

        return this.savehistory.execute(data.city).pipe(
          switchMap(saved => {
            if (!saved) {
              return of(data);
            }

            return this.gethistory.execute().pipe(
              tap(history => {
                console.log('history', history);
                this.searchHistory.set(history);
              }),
              map(() => data)
            );
          })
        );
      }),

      catchError((err: HttpErrorResponse) => {
        const msg =
          err.status === 404
            ? `City "${cityName}" was not found. Please verify spelling.`
            : 'Failed to fetch weather data.';

        if (!isSilent) {
          this.error.set(msg);
        }

        return throwError(() => err);
      }),

      finalize(() => {
        if (!isSilent) {
          this.loading.set(false);
        }
      })
    );
  
}




  private refreshCitySilently(cityName: string): void {
    this.searchusecase.execute(cityName).pipe(tap((data) => {
      this.currentCity.set(data);
      this.error.set(null);
    }


    ),
      catchError((err) => {
        console.warn('Background refresh failed:', err);
        return [];
      })

    ).subscribe();
  }

  private resetPolling(cityName: string): void {

    this.stopPolling();
    this.pollingSub = timer(45000, 45000).subscribe(() => {
      this.refreshCitySilently(cityName);
    });
  }

  private stopPolling(): void {
    if (this.pollingSub) {
      this.pollingSub.unsubscribe();
      this.pollingSub = null;
    }
  }

  toggleUnit(): void {
    const next = this.temperatureUnit() === 'C' ? 'F' : 'C';
    this.temperatureUnit.set(next);
  }

  clearError(): void {
    this.error.set(null);
  }

  ngOnDestroy(): void {
    this.stopPolling();
  }



}
