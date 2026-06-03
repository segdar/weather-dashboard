import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'tempConverter',
  pure: true,
  standalone: true
})
export class TempConverterPipe implements PipeTransform {
  transform(value: number | null | undefined, unit: 'C' | 'F' = 'C'): string {
    if (value === null || value === undefined) {
      return '--';
    }

    const celsius  = value - 273.15;

    if (unit === 'F') {
      const fahrenheit = (celsius * 9) / 5 + 32;
      return `${Math.round(fahrenheit)}°F`;
    }

    return `${Math.round(celsius)}°C`;
  }
}
