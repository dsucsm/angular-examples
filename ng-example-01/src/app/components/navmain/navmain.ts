import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive  } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive ],
  selector: 'app-navmain',
  styleUrl: './navmain.css',
  templateUrl: './navmain.html',
})
export class Navmain {
  router= inject(Router);
  protected readonly title = signal('Capital Invement');
  onLogout() {
    alert('You have been logged out successfully !');
    this.router.navigate(['login']);
  }
}
