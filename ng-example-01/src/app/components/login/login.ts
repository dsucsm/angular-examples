import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  username = '';
  password = '';
  router= inject(Router);
  onLogin() {
    // Implement login logic here
    console.log(`Username: ${this.username}, Password: ${this.password}`);
    alert(`Username: ${this.username}, Password: ${this.password}`);
    this.router.navigate(['home']);
  }   
}
