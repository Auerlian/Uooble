import { Component } from '@angular/core';
import { ThemeService } from './service/accessibility.service';

@Component({
  selector: 'jhi-theme-switcher',
  template: `
    <select (change)="onThemeChange($event.target.value)">
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  `,
})
export class ThemeSwitcherComponent {
  constructor(private themeService: ThemeService) {}

  onThemeChange(theme: string): void {
    this.themeService.setTheme(theme);
  }
}
