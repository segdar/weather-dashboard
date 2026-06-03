import { Injectable } from "@angular/core";
import { WeatherHistoryRepository } from "../../domain/interfaces/weather.repository";

@Injectable({
  providedIn: 'root'
})
export class HistorySaveWeatherUseCase {

  constructor(private weatherHistoryRepository: WeatherHistoryRepository) {
  }

  execute(city: string) {
    return this.weatherHistoryRepository.save(city);
  }

}

@Injectable({
  providedIn: 'root'
})
export class HistoryGetWeatherUseCase {
  constructor(private weatherHistoryRepository: WeatherHistoryRepository) {
  }


  execute() {
    return this.weatherHistoryRepository.getlastFive();
  }

}
