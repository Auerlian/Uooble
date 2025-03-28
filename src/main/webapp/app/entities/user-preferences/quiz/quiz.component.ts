import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserPreferencesService } from 'app/entities/user-preferences/service/user-preferences.service';
import { NewUserPreferences } from 'app/entities/user-preferences/user-preferences.model';
import { dayjs } from 'app/config/dayjs';
import { QUIZ_QUESTIONS } from './quiz.constants';
import { CommonModule } from '@angular/common';
import { QuizQuestionComponent } from '../quiz-question/quiz-question.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'jhi-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss'],
  standalone: true,
  imports: [QuizQuestionComponent, CommonModule],
})
export class QuizComponent implements OnInit {
  questions = QUIZ_QUESTIONS;
  currentQuestionIndex = 0;
  userResponses: Record<number, Set<string>> = {};
  isMobile = false;

  constructor(
    private userPreferencesService: UserPreferencesService,
    private router: Router,
    private modalService: NgbModal,
  ) {}

  ngOnInit(): void {
    this.isMobile = window.innerWidth <= 768;
    window.addEventListener('resize', () => {
      this.isMobile = window.innerWidth <= 768;
    });
  }

  getSelectedOptions(index: number): Set<string> {
    return this.userResponses[index] ?? new Set<string>();
  }

  onOptionToggled(event: { index: number; option: string }): void {
    const { index, option } = event;
    if (!Object.prototype.hasOwnProperty.call(this.userResponses, index)) {
      this.userResponses[index] = new Set<string>();
    }
    const selected = this.userResponses[index];
    if (selected.has(option)) {
      selected.delete(option);
    } else {
      selected.add(option);
    }
  }

  isSelected(index: number, option: string): boolean {
    return this.userResponses[index].has(option);
  }

  hasSelection(index: number): boolean {
    return Object.prototype.hasOwnProperty.call(this.userResponses, index) && this.userResponses[index].size > 0;
  }

  goToQuestion(index: number): void {
    if (index >= 0 && index < this.questions.length) {
      this.currentQuestionIndex = index;
    }
  }

  getAnswer(index: number): string {
    return Array.from(this.userResponses[index] ?? []).join(', ');
  }

  canNavigateTo(index: number): boolean {
    // Allow navigating to current question or any previously answered one
    return index === this.currentQuestionIndex || this.hasSelection(index);
  }

  submitPreferences(): void {
    const getAnswer = (i: number): string => Array.from(this.userResponses[i] ?? []).join(',');

    const prefs: NewUserPreferences = {
      id: null,
      preferredCategories: getAnswer(0),
      eventPreference: getAnswer(1),
      availableDays: getAnswer(4),
      selectionFactors: getAnswer(5),
      createdAt: dayjs(),
      lastUpdatedAt: dayjs(),
    };

    this.userPreferencesService.create(prefs).subscribe({
      next: () => {
        void this.router.navigate(['/user-preferences/quiz-result']);
      },
      error: this.handleSaveError,
    });
  }

  private handleSaveError(err: unknown): void {
    console.error('Failed to save preferences:', err);
    alert('Failed to save preferences.');
  }
}
