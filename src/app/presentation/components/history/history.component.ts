import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherStoreService } from '../../Store/weather.store';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.component.html',
  styleUrl: './history.component.css'
})
export class HistoryComponent {

  constructor( private weatherStore: WeatherStoreService) {

  }

  history = this.weatherStore.searchHistory;

  selectedCity(city:string) {
    this.weatherStore.searchCity(city);
  }

  
 }
