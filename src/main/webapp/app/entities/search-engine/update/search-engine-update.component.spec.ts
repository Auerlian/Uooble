import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';
import { SearchEngineService } from '../service/search-engine.service';
import { ISearchEngine } from '../search-engine.model';
import { SearchEngineFormService } from './search-engine-form.service';

import { SearchEngineUpdateComponent } from './search-engine-update.component';

describe('SearchEngine Management Update Component', () => {
  let comp: SearchEngineUpdateComponent;
  let fixture: ComponentFixture<SearchEngineUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let searchEngineFormService: SearchEngineFormService;
  let searchEngineService: SearchEngineService;
  let teamProUserService: TeamProUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SearchEngineUpdateComponent],
      providers: [
        provideHttpClient(),
        FormBuilder,
        {
          provide: ActivatedRoute,
          useValue: {
            params: from([{}]),
          },
        },
      ],
    })
      .overrideTemplate(SearchEngineUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(SearchEngineUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    searchEngineFormService = TestBed.inject(SearchEngineFormService);
    searchEngineService = TestBed.inject(SearchEngineService);
    teamProUserService = TestBed.inject(TeamProUserService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call TeamProUser query and add missing value', () => {
      const searchEngine: ISearchEngine = { id: 456 };
      const user: ITeamProUser = { id: 21685 };
      searchEngine.user = user;

      const teamProUserCollection: ITeamProUser[] = [{ id: 19267 }];
      jest.spyOn(teamProUserService, 'query').mockReturnValue(of(new HttpResponse({ body: teamProUserCollection })));
      const additionalTeamProUsers = [user];
      const expectedCollection: ITeamProUser[] = [...additionalTeamProUsers, ...teamProUserCollection];
      jest.spyOn(teamProUserService, 'addTeamProUserToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ searchEngine });
      comp.ngOnInit();

      expect(teamProUserService.query).toHaveBeenCalled();
      expect(teamProUserService.addTeamProUserToCollectionIfMissing).toHaveBeenCalledWith(
        teamProUserCollection,
        ...additionalTeamProUsers.map(expect.objectContaining),
      );
      expect(comp.teamProUsersSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const searchEngine: ISearchEngine = { id: 456 };
      const user: ITeamProUser = { id: 23783 };
      searchEngine.user = user;

      activatedRoute.data = of({ searchEngine });
      comp.ngOnInit();

      expect(comp.teamProUsersSharedCollection).toContain(user);
      expect(comp.searchEngine).toEqual(searchEngine);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISearchEngine>>();
      const searchEngine = { id: 123 };
      jest.spyOn(searchEngineFormService, 'getSearchEngine').mockReturnValue(searchEngine);
      jest.spyOn(searchEngineService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ searchEngine });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: searchEngine }));
      saveSubject.complete();

      // THEN
      expect(searchEngineFormService.getSearchEngine).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(searchEngineService.update).toHaveBeenCalledWith(expect.objectContaining(searchEngine));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISearchEngine>>();
      const searchEngine = { id: 123 };
      jest.spyOn(searchEngineFormService, 'getSearchEngine').mockReturnValue({ id: null });
      jest.spyOn(searchEngineService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ searchEngine: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: searchEngine }));
      saveSubject.complete();

      // THEN
      expect(searchEngineFormService.getSearchEngine).toHaveBeenCalled();
      expect(searchEngineService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISearchEngine>>();
      const searchEngine = { id: 123 };
      jest.spyOn(searchEngineService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ searchEngine });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(searchEngineService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareTeamProUser', () => {
      it('Should forward to teamProUserService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(teamProUserService, 'compareTeamProUser');
        comp.compareTeamProUser(entity, entity2);
        expect(teamProUserService.compareTeamProUser).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
