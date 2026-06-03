import { Component, inject } from '@angular/core';
import { WeatherStoreService } from '../../Store/weather.store';
import { CommonModule, DatePipe } from '@angular/common';
import { WeatherVibePipe } from '../../pipes/weather.pipe';
import { TempConverterPipe } from '../../pipes/temp-converter.pipe';
import { Router } from '@angular/router';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, TempConverterPipe, WeatherVibePipe, DatePipe],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.css'
})
export class WeatherComponent {
  weatherState = inject(WeatherStoreService);
  private router = inject(Router);
  city = this.weatherState.currentCity;
  loading = this.weatherState.loading;
  error = this.weatherState.error;
  unit = this.weatherState.temperatureUnit;

  viewDetails(): void {
    const active = this.weatherState.currentCity();
    if (active) {
      this.router.navigate(['/detail', active.city]);
    }
  }

}
