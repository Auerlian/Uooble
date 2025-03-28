import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ITag } from '../service/user-preferences.service';

@Component({
  selector: 'jhi-quiz-question',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz-question.component.html',
  styleUrls: ['./quiz-question.component.scss'],
})
export class QuizQuestionComponent {
  @Input() question!: { title: string; description: string; options: ITag[] };
  @Input() questionIndex!: number;
  @Input() selectedOptions!: Set<number>; // tag IDs
  @Output() toggleOption = new EventEmitter<{ index: number; tag: ITag }>();

  onToggle(tag: ITag): void {
    this.toggleOption.emit({ index: this.questionIndex, tag });
  }

  isSelected(tag: ITag): boolean {
    return this.selectedOptions.has(tag.id);
  }

  isFullWidth(i: number): boolean {
    const len = this.question.options.length;
    return len % 2 === 1 && i === len - 1;
  }
}
