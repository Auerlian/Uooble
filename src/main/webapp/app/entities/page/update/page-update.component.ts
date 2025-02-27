import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';
import { IPage } from '../page.model';
import { PageService } from '../service/page.service';
import { PageFormGroup, PageFormService } from './page-form.service';

@Component({
  standalone: true,
  selector: 'jhi-page-update',
  templateUrl: './page-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class PageUpdateComponent implements OnInit {
  isSaving = false;
  page: IPage | null = null;

  societiesSharedCollection: ISociety[] = [];

  protected pageService = inject(PageService);
  protected pageFormService = inject(PageFormService);
  protected societyService = inject(SocietyService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: PageFormGroup = this.pageFormService.createPageFormGroup();

  compareSociety = (o1: ISociety | null, o2: ISociety | null): boolean => this.societyService.compareSociety(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ page }) => {
      this.page = page;
      if (page) {
        this.updateForm(page);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const page = this.pageFormService.getPage(this.editForm);
    if (page.id !== null) {
      this.subscribeToSaveResponse(this.pageService.update(page));
    } else {
      this.subscribeToSaveResponse(this.pageService.create(page));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IPage>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(page: IPage): void {
    this.page = page;
    this.pageFormService.resetForm(this.editForm, page);

    this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing<ISociety>(
      this.societiesSharedCollection,
      page.society,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.societyService
      .query()
      .pipe(map((res: HttpResponse<ISociety[]>) => res.body ?? []))
      .pipe(map((societies: ISociety[]) => this.societyService.addSocietyToCollectionIfMissing<ISociety>(societies, this.page?.society)))
      .subscribe((societies: ISociety[]) => (this.societiesSharedCollection = societies));
  }
}
