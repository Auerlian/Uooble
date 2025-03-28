import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ITag, UserPreferencesService } from 'app/entities/user-preferences/service/user-preferences.service';
import { NewUserPreferences } from 'app/entities/user-preferences/user-preferences.model';
import { dayjs } from 'app/config/dayjs';
import { QUIZ_QUESTIONS, QuizQuestionMetadata } from './quiz.constants';
import { CommonModule } from '@angular/common';
import { QuizQuestionComponent } from '../quiz-question/quiz-question.component';
import { filter } from 'rxjs';

interface QuizQuestion extends QuizQuestionMetadata {
  options: ITag[];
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
  userResponses: Partial<Record<number, Set<number>>> = {};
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
            options: tags,
          };
        });
      },
      error(err) {
        console.error('Failed to load tag options:', err);
        alert('Failed to load quiz questions.');
      },
    });
  }

  getSelectedOptions = (index: number): Set<number> => this.userResponses[index] ?? new Set<number>();

  onOptionToggled = ({ index, tag }: { index: number; tag: ITag }): void => {
    if (!this.userResponses[index]) {
      this.userResponses[index] = new Set<number>();
    }
    const selected = this.userResponses[index];
    if (selected.has(tag.id)) {
      selected.delete(tag.id);
    } else {
      selected.add(tag.id);
    }
  };

  isSelected = (index: number, tag: ITag): boolean => this.userResponses[index]?.has(tag.id) ?? false;

  hasSelection = (index: number): boolean => (this.userResponses[index]?.size ?? 0) > 0;

  goToQuestion = (index: number): void => {
    if (index >= 0 && index < this.questions.length) {
      this.currentQuestionIndex = index;
    }
  };

  getAnswer = (index: number): string => Array.from(this.userResponses[index] ?? []).join(', ');

  canNavigateTo = (index: number): boolean => index === this.currentQuestionIndex || this.hasSelection(index);

  submitPreferences = (): void => {
    const selectedTagIds: number[] = Object.values(this.userResponses)
      .flatMap(set => Array.from(set ?? []))
      .filter(Boolean);

    void this.router.navigate(['/user-preferences/quiz-result'], {
      queryParams: { filter: selectedTagIds, filterType: 'quizResults' },
    });
  };
}
