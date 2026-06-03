import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { WeatherStoreService } from "../../Store/weather.store";

export const weatherGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const weatherState = inject(WeatherStoreService);

  const cityParam = route.paramMap.get('city');
  const activeCity = weatherState.currentCity();


  if (activeCity && cityParam && activeCity.city.toLowerCase() === cityParam.toLowerCase()) {
    return true;
  }

  console.warn(`Route Guard: Blocked access to detailed metrics for "${cityParam || 'none'}". Bouncing to portal.`);
  return router.parseUrl('/');
};
