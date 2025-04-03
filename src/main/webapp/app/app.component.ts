import { Component, inject, OnInit } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import dayjs from 'dayjs/esm';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import locale from '@angular/common/locales/en';
import { Location } from '@angular/common';
import { AccessibilityInitService } from './entities/accessibility/accessibility.initService';
import { NavbarService } from './layouts/navbar/navbar.service';
// jhipster-needle-angular-add-module-import JHipster will add new module here

import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { fontAwesomeIcons } from './config/font-awesome-icons';
import MainComponent from './layouts/main/main.component';

@Component({
  standalone: true,
  selector: 'jhi-app',
  template: '<jhi-main></jhi-main>',
  imports: [
    MainComponent,
    // jhipster-needle-angular-add-module JHipster will add new module here
  ],
})
export default class AppComponent implements OnInit {
  private readonly applicationConfigService = inject(ApplicationConfigService);
  private readonly iconLibrary = inject(FaIconLibrary);
  private readonly dpConfig = inject(NgbDatepickerConfig);

  constructor(
    private location: Location,
    private navbarService: NavbarService,
    private accessibilityInitService: AccessibilityInitService,
  ) {
    this.applicationConfigService.setEndpointPrefix(SERVER_API_URL);
    registerLocaleData(locale);
    this.iconLibrary.addIcons(...fontAwesomeIcons);
    this.dpConfig.minDate = { year: dayjs().subtract(100, 'year').year(), month: 1, day: 1 };
  }
  ngOnInit(): void {
    // Listen for path changes every 200ms
    let lastPath = this.location.path();

    setInterval(() => {
      const currentPath = this.location.path();
      if (currentPath !== lastPath) {
        lastPath = currentPath;

        const isErrorPage = currentPath.includes('404');
        if (!isErrorPage) {
          this.navbarService.show();
        }
      }
    }, 200);
  }
}
