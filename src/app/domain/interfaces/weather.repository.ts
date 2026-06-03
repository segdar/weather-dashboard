import { Observable } from "rxjs";
import { Weather } from "../entities/weather";

export abstract class WeatherRepository {
  abstract getCurrentWeather(city: string): Observable<Weather>;
}

export abstract class WeatherHistoryRepository {
  abstract save(city: string): Observable<boolean>;
  abstract getlastFive(): Observable<string[]>;
}
