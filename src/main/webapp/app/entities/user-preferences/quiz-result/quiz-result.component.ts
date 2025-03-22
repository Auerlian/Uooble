import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'jhi-quiz-result',
  standalone: true,
  templateUrl: './quiz-result.component.html',
  styleUrls: ['./quiz-result.component.scss'],
  imports: [CommonModule],
})
export class QuizResultComponent implements OnInit {
  isLoading = false;
  recommendations: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.isLoading = true;

    this.http.get<any[]>('/api/recommendations').subscribe({
      next: data => {
        this.recommendations = data;
        this.isLoading = false;
      },
      error: err => {
        console.error('Failed to load recommendations:', err);
        this.isLoading = false;
      },
    });
  }
}
