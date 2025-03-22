import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UserPreferencesService } from '../service/user-preferences.service'; // Adjust the path if needed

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

  constructor(private userPreferencesService: UserPreferencesService) {}

  ngOnInit(): void {
    this.isLoading = true;

    this.userPreferencesService.getRecommendations().subscribe({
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
