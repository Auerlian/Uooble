import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive, Router } from '@angular/router';
import SharedModule from 'app/shared/shared.module';
import { NgOptimizedImage } from '@angular/common';
import { NavbarService } from '../navbar/navbar.service';

// Declare Runner so TypeScript recognizes it.
declare const Runner: any;

@Component({
  standalone: true,
  selector: 'jhi-error',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.scss'],
  imports: [SharedModule, RouterLink, RouterLinkActive],
})
export default class ErrorComponent implements OnInit, AfterViewInit {
  errorMessage = signal<string | undefined>(undefined);
  runner: any;
  // Get a reference to the start button from the template.
  startGameButton?: ElementRef<HTMLButtonElement>;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  constructor(private navbarService: NavbarService) {}
  ngOnInit(): void {
    this.navbarService.hide();
    this.route.data.subscribe(routeData => {
      if (routeData.errorMessage) {
        this.errorMessage.set(routeData.errorMessage);
      }
    });
  }

  ngAfterViewInit(): void {
    // Initialize the Runner instance (from the external script included via angular.json).
    this.runner = Runner.instance_ || new Runner('.interstitial-wrapper');
  }

  homeAndRefresh(): void {
    this.router.navigate(['/']).then(() => {
      window.location.reload();
    });
  }

  startGame(): void {
    // Hide the start button when clicked.
    if (this.startGameButton) {
      this.startGameButton.nativeElement.style.display = 'none';
    }
    // Start the T-Rex game if it's not already playing.
    if (this.runner && !this.runner.playing) {
      this.runner.loadSounds();
      this.runner.playing = true;
      this.runner.update();
      // Trigger a jump to effectively start the game.
      if (!this.runner.tRex.jumping && !this.runner.tRex.ducking) {
        this.runner.playSound(this.runner.soundFx.BUTTON_PRESS);
        this.runner.tRex.startJump(this.runner.currentSpeed);
      }
    }
  }
}
