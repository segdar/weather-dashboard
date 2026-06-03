import { Routes } from '@angular/router';
import { DetailComponent } from './presentation/components/detail/detail.component';
import { DashboardComponent } from './presentation/page/dashboard/dashboard.component';
import { weatherGuard } from './presentation/page/guards/weather.guard';

export const routes: Routes = [
  { path: '', component: DashboardComponent, title: 'Global Weather Portal' },
  { path: 'detail/:city', component: DetailComponent, canActivate: [weatherGuard], title: 'Weather Details Analytics' },
  { path: '**', redirectTo: '' }
];
