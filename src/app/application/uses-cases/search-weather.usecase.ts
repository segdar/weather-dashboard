import { Injectable } from "@angular/core";
import { WeatherRepository } from "../../domain/interfaces/weather.repository";

@Injectable({
  providedIn: 'root'
})
export class SearchWeatherUseCase {

  constructor(
    private weatherRepository: WeatherRepository
  ) { }

  execute(city: string) {
    return this.weatherRepository.getCurrentWeather(city);
  }
}
