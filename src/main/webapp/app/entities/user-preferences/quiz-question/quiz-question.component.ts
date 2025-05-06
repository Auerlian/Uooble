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
  @Input() isLastQuestion = false;
  @Input() isActive = false;
  @Output() toggleOption = new EventEmitter<{ index: number; tag: ITag }>();
  @Output() next = new EventEmitter<void>();
  @Output() enterPressed = new EventEmitter<void>();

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
  onKeydown(event: KeyboardEvent, tag: ITag): void {
    if (event.code === 'Space' || event.key === ' ') {
      event.preventDefault();
      this.onToggle(tag);
    } else if (event.code === 'Enter' || event.key === 'Enter') {
      event.preventDefault();
      this.enterPressed.emit(); // 👉 向父组件发出 "下一题" 的事件
    }
  }

  public focusFirstOption(): void {
    setTimeout(() => {
      const firstOptionButton = document.querySelector(
        `jhi-quiz-question:nth-of-type(${this.questionIndex + 1}) .option-btn[tabindex='0']`,
      ) as HTMLElement;
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      firstOptionButton?.focus();
    }, 0);
  }
}
