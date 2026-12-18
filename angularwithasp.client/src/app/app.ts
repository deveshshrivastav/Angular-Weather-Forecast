import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ChangeDetectorRef, signal } from '@angular/core';

interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {

  public forecasts: WeatherForecast[] = [];
  public loading = true;
  public errorMessage = '';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.getForecasts();
  }

  getForecasts(): void {
    this.http.get<WeatherForecast[]>('/weatherforecast').subscribe({
      next: (result) => {
        this.forecasts = result;
        this.loading = false;
        this.cdr.detectChanges();

        console.log('Weather records displayed:', this.forecasts.length);
      },
      error: (error) => {
        console.error('Weather API error:', error);
        this.errorMessage = 'Unable to load weather data.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  protected readonly title = signal('angularwithaspnew.client');
}
