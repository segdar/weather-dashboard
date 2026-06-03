import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "../../../environments/ environment";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class WeatherApiInterceptor implements HttpInterceptor {

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    console.log('INTERCEPTOR EXECUTED');

    const request = req.clone({
      setParams: {
        appid: environment.weatherApiKey
      }
    });

    return next.handle(request);
  }
}
