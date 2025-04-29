import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule, NgbTypeaheadModule } from '@ng-bootstrap/ng-bootstrap';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { AlertComponent } from './alert/alert.component';
import { AlertErrorComponent } from './alert/alert-error.component';
import { ThemeSwitcherComponent } from 'app/entities/accessibility/theme-switcher.component';
import { RouterModule } from '@angular/router';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';

/**
 * Application wide Module
 */
@NgModule({
  imports: [AlertComponent, AlertErrorComponent, CommonModule, NgbTypeaheadModule, RouterModule],
  declarations: [ThemeSwitcherComponent, BreadcrumbComponent],
  exports: [
    CommonModule,
    NgbModule,
    FontAwesomeModule,
    AlertComponent,
    AlertErrorComponent,
    ThemeSwitcherComponent,
    NgbTypeaheadModule,
    BreadcrumbComponent,
  ],
})
export default class SharedModule {}
