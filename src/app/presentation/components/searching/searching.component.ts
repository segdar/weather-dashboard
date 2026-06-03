import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, EMPTY, Subject, switchMap, takeUntil } from 'rxjs';
import { WeatherStoreService } from '../../Store/weather.store';

@Component({
  selector: 'app-searching',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './searching.component.html',
  styleUrl: './searching.component.css'
})
export class SearchingComponent implements OnInit,OnDestroy {
  
  searchControl = new FormControl('');
  private destroyed = new Subject<void>();

  constructor(private weatherStore: WeatherStoreService) {
  }

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(val => {
        const trimmed = (val || '').trim();
        if (trimmed.length >= 2) {
          return this.weatherStore.searchCity(trimmed).pipe(catchError(err => {
            console.error('Weather Error:', err.message);
            return EMPTY;
          }))
        }
        return EMPTY;
      }),
      takeUntil(this.destroyed)
      
    ).subscribe();
  }

  setSearchValue(value: string): void {
    this.searchControl.setValue(value, { emitEvent: false });
  }

  clearSearch(): void {
    this.searchControl.setValue('', { emitEvent: false });
  }
  
  ngOnDestroy(): void {
    this.destroyed.next();
    this.destroyed.complete();
  }


}
