import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { WeatherStoreService } from '../../Store/weather.store';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.css'
})
export class DetailComponent {



  constructor(public weatherState: WeatherStoreService, private route:ActivatedRoute) {
  }

  cityName = '';

  ngOnInit(): void {
    this.cityName = this.route.snapshot.paramMap.get('city') || '';
  }

 
  getPressureSystem(hPa: number): string {
    if (hPa > 1013) return 'High Pressure System (Clear weather)';
    if (hPa < 1009) return 'Low Pressure System (Unstable weather)';
    return 'Normal Barometric Levels';
  }
}
