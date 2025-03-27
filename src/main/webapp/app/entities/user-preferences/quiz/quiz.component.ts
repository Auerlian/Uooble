import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserPreferencesService } from 'app/entities/user-preferences/service/user-preferences.service';
import { NewUserPreferences } from 'app/entities/user-preferences/user-preferences.model';
import { dayjs } from 'app/config/dayjs';
import { QUIZ_QUESTIONS, QuizQuestionMetadata } from './quiz.constants';
import { CommonModule } from '@angular/common';
import { QuizQuestionComponent } from '../quiz-question/quiz-question.component';

interface QuizQuestion extends QuizQuestionMetadata {
  options: string[];
}

@Component({
  selector: 'jhi-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss'],
  standalone: true,
  imports: [QuizQuestionComponent, CommonModule],
})
export class QuizComponent implements OnInit {
  questions: QuizQuestion[] = [];
  currentQuestionIndex = 0;
  userResponses: Partial<Record<number, Set<string>>> = {};
  isMobile = false;

  constructor(
    private userPreferencesService: UserPreferencesService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.isMobile = window.innerWidth <= 768;
    window.addEventListener('resize', () => {
      this.isMobile = window.innerWidth <= 768;
    });

    this.userPreferencesService.getQuizTagsGroupedByQuestion().subscribe({
      next: tagGroups => {
        this.questions = QUIZ_QUESTIONS.map(meta => {
          const tags = tagGroups[meta.id] ?? [];
          return {
            ...meta,
            options: tags.map(tag => tag.label),
          };
        });
      },
      error(err) {
        console.error('Failed to load tag options:', err);
        alert('Failed to load quiz questions.');
      },
    });
  }

  getSelectedOptions = (index: number): Set<string> => this.userResponses[index] ?? new Set<string>();

  onOptionToggled = ({ index, option }: { index: number; option: string }): void => {
    if (!this.userResponses[index]) {
      this.userResponses[index] = new Set<string>();
    }
    const selected = this.userResponses[index];
    if (selected.has(option)) {
      selected.delete(option);
    } else {
      selected.add(option);
    }
  };

  isSelected = (index: number, option: string): boolean => this.userResponses[index]?.has(option) ?? false;

  hasSelection = (index: number): boolean => (this.userResponses[index]?.size ?? 0) > 0;

  goToQuestion = (index: number): void => {
    if (index >= 0 && index < this.questions.length) {
      this.currentQuestionIndex = index;
    }
  };

  getAnswer = (index: number): string => Array.from(this.userResponses[index] ?? []).join(', ');

  canNavigateTo = (index: number): boolean => index === this.currentQuestionIndex || this.hasSelection(index);

  submitPreferences = (): void => {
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
      error(err) {
        console.error('Failed to save preferences:', err);
        alert('Failed to save preferences.');
      },
    });
  };
}
