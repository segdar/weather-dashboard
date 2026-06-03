import { Component, inject, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { WeatherStoreService } from '../../Store/weather.store';
import { SearchingComponent } from '../../components/searching/searching.component';
import { HistoryComponent } from '../../components/history/history.component';
import { WeatherComponent } from '../../components/weather/weather.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [HistoryComponent,WeatherComponent,SearchingComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  weatherState = inject(WeatherStoreService);
 


  onCleared(): void {
    this.weatherState.clearError();
  }

  
}
