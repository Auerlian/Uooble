import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NavbarService {
  visible = new BehaviorSubject<boolean>(true);
  visible$ = this.visible.asObservable();

  show(): void {
    this.visible.next(true);
  }

  hide(): void {
    this.visible.next(false);
  }
}
