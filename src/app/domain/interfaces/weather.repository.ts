import { Observable } from "rxjs";
import { Weather } from "../entities/weather";

export abstract class WeatherRepository {
  abstract getCurrentWeather(city: string): Observable<Weather>;
}
