import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'jhi-quiz-result',
  standalone: true,
  templateUrl: './quiz-result.component.html',
  styleUrls: ['./quiz-result.component.scss'],
  imports: [CommonModule],
})
export class QuizResultComponent implements OnInit {
  tagIds: number[] = [];
  filterType: string | null = null;

  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      const raw = params.getAll('filter');
      this.filterType = params.get('filterType');
      this.tagIds = raw
        .flatMap(val => val.split(','))
        .map(id => Number(id))
        .filter(id => !isNaN(id));
    });
  }
}
