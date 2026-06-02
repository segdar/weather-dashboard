import { HttpClient } from "@angular/common/http";
import { WeatherRepository } from "../../domain/interfaces/weather.repository";
import { Injectable } from "@angular/core";
import { Observable, firstValueFrom, map } from "rxjs";
import { Weather } from "../../domain/entities/weather";
import { WeatherDto } from "../dtos/weather.dtos";
import { WeatherMapper } from "../mappers/weather.dto";
import { environment } from "../../../environments/ environment";

@Injectable({
  providedIn: 'root'
})
export class OpenWeatherRepository implements WeatherRepository {

  constructor(private http: HttpClient) { }

  getCurrentWeather(city: string): Observable<Weather> {
    return this.http.get<WeatherDto>(environment.weatherApiUrl, {
      params: {
        q: city
      }
    }).pipe(
      map(dto => WeatherMapper.toDomain(dto))
    );
  }
}
