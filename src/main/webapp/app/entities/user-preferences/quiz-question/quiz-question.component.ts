import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'jhi-quiz-question',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz-question.component.html',
  styleUrls: ['./quiz-question.component.scss'],
})
export class QuizQuestionComponent {
  @Input() question!: { title: string; description: string; options: string[] };
  @Input() questionIndex!: number;
  @Input() selectedOptions!: Set<string>;
  @Output() toggleOption = new EventEmitter<{ index: number; option: string }>();

  onToggle(option: string): void {
    this.toggleOption.emit({ index: this.questionIndex, option });
  }

  isSelected(option: string): boolean {
    return this.selectedOptions.has(option);
  }

  isFullWidth(i: number): boolean {
    const len = this.question.options.length;
    return len % 2 === 1 && i === len - 1;
  }
}
