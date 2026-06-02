import { Weather } from "../../domain/entities/weather";
import { WeatherDto } from "../dtos/weather.dtos";

export class WeatherMapper {
  static toDomain(dto: WeatherDto): Weather {
    return new Weather(
      dto.name,
      dto.sys.country,
      dto.main.temp,
      dto.main.humidity,
      dto.main.feels_like,
      dto.weather[0].description,
      dto.weather[0].icon,
      dto.wind.speed,
      new Date(dto.dt * 1000)
    );
  }
}
