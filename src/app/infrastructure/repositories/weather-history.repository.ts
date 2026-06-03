import { Injectable } from "@angular/core";
import { WeatherHistoryRepository } from "../../domain/interfaces/weather.repository";
import { Observable, of } from "rxjs";




@Injectable({
  providedIn: 'root'
})
export class HistoryWeatherRepository implements WeatherHistoryRepository {
  private readonly STORAGE_KEY = 'weather_search_history';

  save(city: string):Observable<boolean> {
    const formattedCity = city.trim();

    const rawData = localStorage.getItem(this.STORAGE_KEY);
    let list: string[] = rawData ? JSON.parse(rawData) : [];
    list = list.filter(c => c.toLowerCase() !== formattedCity.toLowerCase());
    list.unshift(formattedCity);
    const limitedHistory = list.slice(0, 5);
    list = limitedHistory;
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
    return of(true);
  }



  getlastFive(): Observable<string[]> {
    const rawData = localStorage.getItem(this.STORAGE_KEY);
    if (!rawData) return of([]);
    const parsed: any[] = JSON.parse(rawData);
    return of(parsed);
    }



}
