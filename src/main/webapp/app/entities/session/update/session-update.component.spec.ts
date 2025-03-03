import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { IPage } from 'app/entities/page/page.model';
import { PageService } from 'app/entities/page/service/page.service';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';
import { ISession } from '../session.model';
import { SessionService } from '../service/session.service';
import { SessionFormService } from './session-form.service';

import { SessionUpdateComponent } from './session-update.component';

describe('Session Management Update Component', () => {
  let comp: SessionUpdateComponent;
  let fixture: ComponentFixture<SessionUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let sessionFormService: SessionFormService;
  let sessionService: SessionService;
  let pageService: PageService;
  let teamProUserService: TeamProUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SessionUpdateComponent],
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
      .overrideTemplate(SessionUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(SessionUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    sessionFormService = TestBed.inject(SessionFormService);
    sessionService = TestBed.inject(SessionService);
    pageService = TestBed.inject(PageService);
    teamProUserService = TestBed.inject(TeamProUserService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call Page query and add missing value', () => {
      const session: ISession = { id: 456 };
      const page: IPage = { id: 19383 };
      session.page = page;

      const pageCollection: IPage[] = [{ id: 23821 }];
      jest.spyOn(pageService, 'query').mockReturnValue(of(new HttpResponse({ body: pageCollection })));
      const additionalPages = [page];
      const expectedCollection: IPage[] = [...additionalPages, ...pageCollection];
      jest.spyOn(pageService, 'addPageToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ session });
      comp.ngOnInit();

      expect(pageService.query).toHaveBeenCalled();
      expect(pageService.addPageToCollectionIfMissing).toHaveBeenCalledWith(
        pageCollection,
        ...additionalPages.map(expect.objectContaining),
      );
      expect(comp.pagesSharedCollection).toEqual(expectedCollection);
    });

    it('Should call TeamProUser query and add missing value', () => {
      const session: ISession = { id: 456 };
      const user: ITeamProUser = { id: 24289 };
      session.user = user;

      const teamProUserCollection: ITeamProUser[] = [{ id: 19356 }];
      jest.spyOn(teamProUserService, 'query').mockReturnValue(of(new HttpResponse({ body: teamProUserCollection })));
      const additionalTeamProUsers = [user];
      const expectedCollection: ITeamProUser[] = [...additionalTeamProUsers, ...teamProUserCollection];
      jest.spyOn(teamProUserService, 'addTeamProUserToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ session });
      comp.ngOnInit();

      expect(teamProUserService.query).toHaveBeenCalled();
      expect(teamProUserService.addTeamProUserToCollectionIfMissing).toHaveBeenCalledWith(
        teamProUserCollection,
        ...additionalTeamProUsers.map(expect.objectContaining),
      );
      expect(comp.teamProUsersSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const session: ISession = { id: 456 };
      const page: IPage = { id: 16474 };
      session.page = page;
      const user: ITeamProUser = { id: 29090 };
      session.user = user;

      activatedRoute.data = of({ session });
      comp.ngOnInit();

      expect(comp.pagesSharedCollection).toContain(page);
      expect(comp.teamProUsersSharedCollection).toContain(user);
      expect(comp.session).toEqual(session);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISession>>();
      const session = { id: 123 };
      jest.spyOn(sessionFormService, 'getSession').mockReturnValue(session);
      jest.spyOn(sessionService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ session });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: session }));
      saveSubject.complete();

      // THEN
      expect(sessionFormService.getSession).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(sessionService.update).toHaveBeenCalledWith(expect.objectContaining(session));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISession>>();
      const session = { id: 123 };
      jest.spyOn(sessionFormService, 'getSession').mockReturnValue({ id: null });
      jest.spyOn(sessionService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ session: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: session }));
      saveSubject.complete();

      // THEN
      expect(sessionFormService.getSession).toHaveBeenCalled();
      expect(sessionService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISession>>();
      const session = { id: 123 };
      jest.spyOn(sessionService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ session });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(sessionService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('comparePage', () => {
      it('Should forward to pageService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(pageService, 'comparePage');
        comp.comparePage(entity, entity2);
        expect(pageService.comparePage).toHaveBeenCalledWith(entity, entity2);
      });
    });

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
